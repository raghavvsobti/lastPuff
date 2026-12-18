/**
 * Rules for the cloud copy of the app state (Supabase table `user_state`).
 *
 * Everything syncs, health answers included, except data tied to one phone:
 * the recorded voice file lives on the phone that made it.
 */
import type { AppState } from '@/store/state';

/** One row of `user_state`: the whole state as JSON, plus when it last changed (ms). */
export type CloudCopy = { state: Partial<AppState>; changedAt: number };

/** The state to upload: drops the fields only this phone can use. */
export function toCloud(s: AppState): Partial<AppState> {
  const { recordingUri: _recording, ...rest } = s;
  return rest;
}

/**
 * Builds the state to keep after reading the cloud copy. The cloud copy wins,
 * but this phone keeps its own recording. Without a recording on this phone,
 * "My voice" falls back to the app voice.
 */
export function fromCloud(remote: Partial<AppState>, local: AppState, changedAt: number): AppState {
  const recordingUri = local.recordingUri;
  const voice = remote.voice === 'mine' && !recordingUri ? 'female' : (remote.voice ?? local.voice);
  return {
    ...local,
    ...remote,
    // A cloud copy saved before consent never replaces the consent given on this phone.
    consentAt: remote.consentAt ?? local.consentAt,
    recordingUri,
    voice,
    changedAt,
  } as AppState;
}

/**
 * Which copy wins.
 * - Right after sign-in, the cloud copy wins: a new phone has only the age check and consent.
 * - Later (app back in front), the newer copy wins.
 */
export function pickCopy(
  moment: 'sign-in' | 'resume',
  localChangedAt: number | undefined,
  remote: CloudCopy | null,
): 'cloud' | 'local' {
  if (!remote) return 'local';
  if (moment === 'sign-in') return 'cloud';
  return remote.changedAt > (localChangedAt ?? 0) ? 'cloud' : 'local';
}

/** Turns a stored row back into a copy, or null when the row is missing or broken. */
export function readRow(row: unknown): CloudCopy | null {
  if (!row || typeof row !== 'object') return null;
  const { state, changed_at } = row as { state?: unknown; changed_at?: unknown };
  if (!state || typeof state !== 'object' || Array.isArray(state)) return null;
  const changedAt = typeof changed_at === 'number' ? changed_at : Number(changed_at);
  if (!Number.isFinite(changedAt) || changedAt <= 0) return null;
  return { state: state as Partial<AppState>, changedAt };
}
