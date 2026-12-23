import { actions } from './actions';
import { getState, resetState, retryStorage, setState } from './index';
import { storage } from './storage';

const unavailable = () => { throw new Error('unavailable'); };

afterEach(() => {
  jest.restoreAllMocks();
  resetState();
});

it('retains the latest snapshot through a temporary SQLite write failure', () => {
  jest.spyOn(storage, 'save').mockImplementationOnce(unavailable).mockImplementationOnce(unavailable);
  setState({ consentAt: 1 });
  setState({ reasons: ['family'] });
  expect(getState().reasons).toEqual(['family']);
  retryStorage();
  expect(JSON.parse(storage.load()!)).toMatchObject({ consentAt: 1, reasons: ['family'] });
});

it('retries deleting files and SQLite before confirming deletion', () => {
  const done = jest.fn();
  const remove = jest.fn().mockImplementationOnce(unavailable);
  setState({ consentAt: 1 });
  jest.spyOn(storage, 'clear').mockImplementationOnce(unavailable);
  resetState(done, remove);
  expect(getState().consentAt).toBeUndefined();
  retryStorage();
  expect(done).not.toHaveBeenCalled();
  retryStorage();
  expect(done).toHaveBeenCalledTimes(1);
  expect(storage.load()).toBeNull();
});

it('never overwrites data during a failed startup read', () => {
  jest.isolateModules(() => {
    const local = jest.requireMock<typeof import('./storage')>('./storage');
    jest.spyOn(local.storage, 'load').mockImplementationOnce(unavailable).mockReturnValue('{"consentAt":1,"reasons":null,"program":{"completedAt":null}}');
    const save = jest.spyOn(local.storage, 'save');
    const store = jest.requireActual<typeof import('./index')>('./index');
    store.setState({ consentAt: 2 });
    expect(save).not.toHaveBeenCalled();
    store.retryStorage();
    expect(store.getState()).toMatchObject({ consentAt: 1, reasons: [], program: { completedAt: {} } });
  });
});

it('corrects the latest slip without restarting the counter or losing earlier slips', () => {
  actions.logSlip(0);
  actions.logSlip(1);
  const before = getState();
  actions.updateSlipAmount(2);
  expect(getState()).toEqual({ ...before, changedAt: expect.any(Number), slips: [before.slips[0], { ...before.slips[1], amount: 2 }] });
});

/** Loads the store from a saved JSON string, as on app start. */
function loadSaved(saved: string) {
  let loaded!: ReturnType<typeof getState>;
  jest.isolateModules(() => {
    const local = jest.requireMock<typeof import('./storage')>('./storage');
    jest.spyOn(local.storage, 'load').mockReturnValue(saved);
    loaded = jest.requireActual<typeof import('./index')>('./index').getState();
  });
  return loaded;
}

it('counts cravings ridden and keeps the count across a restart', () => {
  setState({ consentAt: 1 });
  expect(getState().cravingsRidden ?? 0).toBe(0);
  actions.cravingRidden();
  actions.cravingRidden();
  expect(getState().cravingsRidden).toBe(2);
  expect(loadSaved(storage.load()!).cravingsRidden).toBe(2);
});

it.each([undefined, null, -3, 1.5, '4', Number.NaN])('starts cravings ridden at 0 for a missing or broken saved value (%p)', (value) => {
  expect(loadSaved(JSON.stringify({ consentAt: 1, cravingsRidden: value })).cravingsRidden).toBe(0);
});

it('loads an old save that has none of the newer lists or objects', () => {
  // A save from before the diary, tasks, urge surfing, products and the cravings count existed.
  const old = {
    version: 1,
    consentAt: 1,
    reasons: ['family'],
    triggers: [],
    voice: 'female',
    bankedFreeDays: 3,
    bestStreakDays: 3,
    scriptPlays: 4,
    program: { completedAt: { 0: 5 }, stepReached: {} },
  };
  let s!: ReturnType<typeof getState>;
  expect(() => { s = loadSaved(JSON.stringify(old)); }).not.toThrow();
  expect(s).toMatchObject({
    consentAt: 1,
    reasons: ['family'],
    bankedFreeDays: 3,
    scriptPlays: 4,
    tasks: {},
    urgeWaits: [],
    products: [],
    diary: [],
    cravingsRidden: 0,
    slips: [],
    checkIns: [],
    crisisOpenedAt: [],
    milestonesSeen: [],
    doctor: {},
    buddy: { status: 'none' },
    coach: { messages: [], ratings: [] },
    program: { completedAt: { 0: 5 }, stepReached: {}, devOpened: [] },
  });
  expect(s.settings.privateNotifications).toBe(true);
});

it.each([null, 'x', 7, [], {}])('repairs a save whose newer fields hold the wrong type (%p)', (bad) => {
  const s = loadSaved(JSON.stringify({ consentAt: 1, tasks: bad, urgeWaits: bad, products: bad, diary: bad }));
  expect(Array.isArray(s.urgeWaits) && Array.isArray(s.products) && Array.isArray(s.diary)).toBe(true);
  expect(s.tasks && typeof s.tasks === 'object' && !Array.isArray(s.tasks)).toBe(true);
});
