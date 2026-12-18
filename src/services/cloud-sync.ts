/**
 * Keeps one copy of the app state per user in Supabase (table `user_state`, see supabase/migrations).
 *
 * - After sign-in: the cloud copy wins if it exists, else this phone's copy is uploaded.
 * - After each change: upload, 1.5 s after the last change.
 * - App back in front: the newer copy wins. App sent to the back: upload now.
 * Rules live in src/logic/sync.ts.
 */
import { AppState as RNAppState, type NativeEventSubscription } from 'react-native';

import { fromCloud, pickCopy, readRow, toCloud } from '@/logic/sync';
import { getState, replaceState, subscribe } from '@/store';

import { supabase } from './supabase';

const TABLE = 'user_state';
const PUSH_DELAY_MS = 1500;

let userId: string | null = null;
let unsubscribe: (() => void) | undefined;
let appStateSub: NativeEventSubscription | undefined;
let timer: ReturnType<typeof setTimeout> | undefined;
/** changedAt of the copy the cloud holds, so a pulled copy is not uploaded again. */
let cloudChangedAt = 0;

export async function startSync(uid: string, moment: 'sign-in' | 'resume') {
  stopSync();
  userId = uid;
  cloudChangedAt = 0;
  unsubscribe = subscribe(schedulePush);
  appStateSub = RNAppState.addEventListener('change', (s) => {
    if (s === 'active') void pull('resume');
    else if (s === 'background') void flushSync();
  });
  await pull(moment);
}

export function stopSync() {
  if (timer) clearTimeout(timer);
  timer = undefined;
  unsubscribe?.();
  unsubscribe = undefined;
  appStateSub?.remove();
  appStateSub = undefined;
  userId = null;
}

async function pull(moment: 'sign-in' | 'resume') {
  const sb = supabase();
  const uid = userId;
  if (!sb || !uid) return;
  const { data, error } = await sb.from(TABLE).select('state, changed_at').eq('user_id', uid).maybeSingle();
  if (error || uid !== userId) return; // Offline: keep working on this phone, try again later.
  const remote = readRow(data);
  const local = getState();
  if (remote && pickCopy(moment, local.changedAt, remote) === 'cloud') {
    cloudChangedAt = remote.changedAt;
    replaceState(fromCloud(remote.state, local, remote.changedAt));
    return;
  }
  if (remote) cloudChangedAt = remote.changedAt;
  await push();
}

function schedulePush() {
  if (!userId || !needsPush()) return;
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => void push(), PUSH_DELAY_MS);
}

function needsPush() {
  const s = getState();
  return s.consentAt !== undefined && (s.changedAt ?? 0) > cloudChangedAt;
}

async function push() {
  if (timer) clearTimeout(timer);
  timer = undefined;
  const sb = supabase();
  const uid = userId;
  if (!sb || !uid || !needsPush()) return;
  const s = getState();
  const changedAt = s.changedAt ?? Date.now();
  const { error } = await sb
    .from(TABLE)
    .upsert({ user_id: uid, state: toCloud(s), changed_at: changedAt }, { onConflict: 'user_id' });
  if (!error && uid === userId) cloudChangedAt = Math.max(cloudChangedAt, changedAt);
}

/** Uploads any change not yet saved (before sign-out, or when the app goes to the back). */
export async function flushSync() {
  await push();
}
