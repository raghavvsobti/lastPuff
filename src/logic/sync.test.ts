import { initialState, type AppState } from '@/store/state';

import { fromCloud, pickCopy, readRow, toCloud } from './sync';

const local = (over: Partial<AppState> = {}): AppState => ({ ...initialState(), consentAt: 1, ...over });

describe('toCloud', () => {
  it('keeps health answers and progress', () => {
    const s = local({ safety: [true, false], reasons: ['kids'], firstName: 'Sam' });
    expect(toCloud(s)).toMatchObject({ safety: [true, false], reasons: ['kids'], firstName: 'Sam' });
  });

  it('leaves out the recording file on this phone', () => {
    expect(toCloud(local({ recordingUri: 'file:///rec.m4a' }))).not.toHaveProperty('recordingUri');
  });
});

describe('fromCloud', () => {
  it('takes the cloud answers and keeps the local recording', () => {
    const s = fromCloud({ reasons: ['health'], voice: 'mine' }, local({ recordingUri: 'file:///a', voice: 'male' }), 50);
    expect(s.reasons).toEqual(['health']);
    expect(s.recordingUri).toBe('file:///a');
    expect(s.voice).toBe('mine');
    expect(s.changedAt).toBe(50);
  });

  it('falls back to the app voice when this phone has no recording', () => {
    expect(fromCloud({ voice: 'mine' }, local(), 1).voice).toBe('female');
  });

  it('keeps local consent when the cloud copy has none', () => {
    expect(fromCloud({}, local({ consentAt: 9 }), 1).consentAt).toBe(9);
  });
});

describe('pickCopy', () => {
  const remote = { state: {}, changedAt: 100 };
  it('uses the local copy when the cloud has none', () => {
    expect(pickCopy('sign-in', 5, null)).toBe('local');
    expect(pickCopy('resume', 5, null)).toBe('local');
  });
  it('uses the cloud copy right after sign-in, even when local is newer', () => {
    expect(pickCopy('sign-in', 500, remote)).toBe('cloud');
  });
  it('uses the newer copy when the app comes back', () => {
    expect(pickCopy('resume', 50, remote)).toBe('cloud');
    expect(pickCopy('resume', 150, remote)).toBe('local');
    expect(pickCopy('resume', 100, remote)).toBe('local');
    expect(pickCopy('resume', undefined, remote)).toBe('cloud');
  });
});

describe('readRow', () => {
  it('reads a stored row', () => {
    expect(readRow({ state: { reasons: [] }, changed_at: '123' })).toEqual({ state: { reasons: [] }, changedAt: 123 });
  });
  it.each([null, undefined, 1, {}, { state: [], changed_at: 1 }, { state: {}, changed_at: 'x' }, { state: {}, changed_at: 0 }])(
    'rejects a broken row %p',
    (row) => expect(readRow(row)).toBeNull(),
  );
});
