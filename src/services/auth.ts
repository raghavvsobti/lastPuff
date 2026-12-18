/**
 * Sign in with Google, remembered between launches.
 *
 * Google gives an ID token on the phone. Supabase checks it and starts a session,
 * which supabase-js keeps in AsyncStorage. Without the settings (dev and smoke
 * builds) sign-in is off and the app works as before, with data on the phone only.
 */
import {
  GoogleSignin,
  isCancelledResponse,
  isErrorWithCode,
  isSuccessResponse,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import type { Session } from '@supabase/supabase-js';
import { useSyncExternalStore } from 'react';

import { authEnabled, env } from '@/config/env';
import { resetState } from '@/store';

import { flushSync, startSync, stopSync } from './cloud-sync';
import { deleteRecording } from './recording';
import { supabase } from './supabase';

type AuthSnapshot = { ready: boolean; session: Session | null };

let snapshot: AuthSnapshot = { ready: !authEnabled, session: null };
const listeners = new Set<() => void>();
let started = false;

function set(next: Partial<AuthSnapshot>) {
  snapshot = { ...snapshot, ...next };
  listeners.forEach((l) => l());
}

/** Restores the saved session once, then follows sign-in and sign-out. */
export function startAuth() {
  const sb = supabase();
  if (started || !sb) return;
  started = true;
  GoogleSignin.configure({ webClientId: env.googleWebClientId, iosClientId: env.googleIosClientId || undefined });
  let syncing: string | undefined;
  // INITIAL_SESSION brings the remembered session. SIGNED_IN follows a new sign-in.
  sb.auth.onAuthStateChange((event, session) => {
    set({ session, ready: true });
    const uid = session?.user.id;
    if (uid && uid !== syncing) {
      syncing = uid;
      void startSync(uid, event === 'INITIAL_SESSION' ? 'resume' : 'sign-in');
    }
    if (!uid) {
      syncing = undefined;
      stopSync();
    }
  });
}

/** The current session. `ready` is false while the saved session is being read. */
export function useAuth(): AuthSnapshot {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => snapshot,
  );
}

/** True when this build needs Google sign-in and nobody is signed in. */
export function needsSignIn() {
  return authEnabled && snapshot.ready && snapshot.session === null;
}

export type SignInResult = 'ok' | 'cancelled' | 'error';

export async function signInWithGoogle(): Promise<SignInResult> {
  const sb = supabase();
  if (!sb) return 'error';
  try {
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    const res = await GoogleSignin.signIn();
    if (isCancelledResponse(res)) return 'cancelled';
    const token = isSuccessResponse(res) ? res.data.idToken : null;
    if (!token) return 'error';
    const { error } = await sb.auth.signInWithIdToken({ provider: 'google', token });
    return error ? 'error' : 'ok';
  } catch (e) {
    if (isErrorWithCode(e) && (e.code === statusCodes.SIGN_IN_CANCELLED || e.code === statusCodes.IN_PROGRESS)) {
      return 'cancelled';
    }
    return 'error';
  }
}

async function endSession() {
  stopSync();
  await GoogleSignin.signOut().catch(() => undefined);
  await supabase()?.auth.signOut().catch(() => undefined);
  // The data is saved in the account. Clear this phone so the next person sees nothing.
  resetState(undefined, deleteRecording);
}

/** Saves the latest changes, then signs out and clears this phone. */
export async function signOut() {
  await flushSync();
  await endSession();
}

/**
 * Deletes the account and its saved data (Google Play needs this in the app),
 * then clears this phone. Returns false when the server could not be reached.
 */
export async function deleteAccount(): Promise<boolean> {
  const sb = supabase();
  if (!sb) return false;
  stopSync();
  const { error } = await sb.rpc('delete_my_account');
  if (error) return false;
  await endSession();
  return true;
}
