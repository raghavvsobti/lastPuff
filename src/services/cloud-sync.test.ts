import { getState, replaceState, resetState, setState } from '@/store';
import { initialState } from '@/store/state';

import { flushSync, startSync, stopSync } from './cloud-sync';

// A fake `user_state` table with one row per user.
const mockRows = new Map<string, { state: object; changed_at: number }>();
let mockOffline = false;
const mockUpsert = jest.fn(async (row: { user_id: string; state: object; changed_at: number }) => {
  if (mockOffline) return { error: { message: 'offline' } };
  mockRows.set(row.user_id, { state: row.state, changed_at: row.changed_at });
  return { error: null };
});
jest.mock('./supabase', () => ({
  supabase: () => ({
    from: () => ({
      select: () => ({
        eq: (_col: string, uid: string) => ({
          maybeSingle: async () => (mockOffline ? { data: null, error: { message: 'offline' } } : { data: mockRows.get(uid) ?? null, error: null }),
        }),
      }),
      upsert: mockUpsert,
    }),
  }),
}));

beforeEach(() => {
  stopSync();
  mockRows.clear();
  mockOffline = false;
  mockUpsert.mockClear();
  resetState();
  replaceState({ ...initialState(), consentAt: 1, changedAt: 10 });
});

it('brings back the saved progress on a new phone', async () => {
  mockRows.set('u1', { state: { consentAt: 1, reasons: ['my kids'], firstName: 'Sam' }, changed_at: 5 });
  await startSync('u1', 'sign-in');
  expect(getState().reasons).toEqual(['my kids']);
  expect(getState().firstName).toBe('Sam');
  expect(mockUpsert).not.toHaveBeenCalled();
});

it('uploads this phone when the account has no saved copy', async () => {
  setState({ reasons: ['money'] });
  await startSync('u1', 'sign-in');
  expect(mockRows.get('u1')?.state).toMatchObject({ reasons: ['money'] });
});

it('uploads changes, without the recording file', async () => {
  await startSync('u1', 'sign-in');
  setState({ firstName: 'Ana', recordingUri: 'file:///rec.m4a' });
  await flushSync();
  const saved = mockRows.get('u1')?.state as Record<string, unknown>;
  expect(saved.firstName).toBe('Ana');
  expect(saved).not.toHaveProperty('recordingUri');
});

it('keeps newer changes on this phone when the app comes back', async () => {
  mockRows.set('u1', { state: { consentAt: 1, firstName: 'Old' }, changed_at: 5 });
  setState({ firstName: 'New' });
  await startSync('u1', 'resume');
  expect(getState().firstName).toBe('New');
  expect(mockRows.get('u1')?.state).toMatchObject({ firstName: 'New' });
});

it('keeps working on the phone while mockOffline', async () => {
  mockOffline = true;
  await startSync('u1', 'sign-in');
  setState({ firstName: 'Kai' });
  await flushSync();
  expect(getState().firstName).toBe('Kai');
  mockOffline = false;
  await flushSync();
  expect(mockRows.get('u1')?.state).toMatchObject({ firstName: 'Kai' });
});
