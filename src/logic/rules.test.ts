import { checkInOutcome, showsUnwellLink, threeBadNights, type CheckInRecord } from './checkin';
import { fill, reasonsStrip, sourcesOf, stripPauses, stripSources } from './copy';
import {
  daysPerYear,
  exampleTotal,
  goalState,
  hoursPerYear,
  pickUpsPerYear,
  moneyInTenYears,
  moneyPerYear,
  moneySaved,
  usesNotTaken,
} from './money';
import { applySlip, bestStreak, daysFree, hoursFree, totalFreeDays } from './streak';
import { comingLabel, earnedBadges, groupWins, nextWin, pendingMilestones, pluralCount, winState } from './timeline';
import { DAY, HOUR } from './time';

const T0 = Date.UTC(2026, 11, 1, 20, 0);

describe('money maths', () => {
  it('money per year = money per week x 52.14', () => {
    expect(moneyPerYear(100)).toBeCloseTo(5214, 5);
    expect(moneyInTenYears(100)).toBeCloseTo(52140, 5);
  });

  it('hours per year = uses per day x 365 x minutes per use / 60', () => {
    expect(pickUpsPerYear(40)).toBe(14600);
    expect(hoursPerYear(12, undefined)).toBe(0);
    expect(hoursPerYear(12, 0)).toBe(365);
    expect(hoursPerYear(12, 1)).toBe(730);
    expect(hoursPerYear(12, 3)).toBe(1460);
    expect(daysPerYear(730)).toBe(30);
  });

  it('example total = pack price / 2 x 365 (half a pack a day)', () => {
    expect(exampleTotal(26)).toBe(4745);
  });

  it('cigarettes not smoked = uses per day x days free; money saved = money per week / 7 x days free', () => {
    expect(usesNotTaken(15, 12)).toBe(180);
    expect(usesNotTaken(15, 0)).toBe(0);
    expect(moneySaved(140, 12)).toBe(240);
  });

  it('goal bar states', () => {
    expect(goalState(undefined, 100)).toEqual({ kind: 'none' });
    expect(goalState({ text: 'A trip' }, 100)).toEqual({ kind: 'noPrice' });
    expect(goalState({ text: 'A trip', price: 6000 }, 1080)).toEqual({ kind: 'progress', percent: 18 });
    expect(goalState({ text: 'A trip', price: 1000 }, 1080)).toEqual({ kind: 'reached' });
  });
});

describe('counters and slips', () => {
  it('counts whole days and hours since the promise', () => {
    const s = { freeSince: T0, bankedFreeDays: 0, bestStreakDays: 0 };
    expect(daysFree(s, T0 + DAY - 1)).toBe(0);
    expect(daysFree(s, T0 + 3 * DAY)).toBe(3);
    expect(hoursFree(s, T0 + 2 * HOUR + 5)).toBe(2);
    expect(daysFree({}, T0)).toBe(0);
  });

  it('a slip resets days free to 0 but keeps total and best', () => {
    const s = { freeSince: T0, bankedFreeDays: 0, bestStreakDays: 0 };
    const after = applySlip(s, T0 + 10 * DAY);
    expect(daysFree(after, T0 + 10 * DAY)).toBe(0);
    expect(totalFreeDays(after, T0 + 10 * DAY)).toBe(10);
    expect(bestStreak(after, T0 + 12 * DAY)).toBe(10);
    expect(totalFreeDays(after, T0 + 15 * DAY)).toBe(15);
  });
});

describe('healing timeline unlocks', () => {
  const wins = [
    { when: '1 day', days: 1 },
    { when: '3 days', days: 3 },
    { when: '1 week', days: 7 },
    { when: '2 weeks', days: 14 },
    { when: '1 month', days: 30 },
    { when: '1 month', days: 30 },
  ];

  it('reaches wins on time and counts down to the next one', () => {
    expect(winState(wins[2], 7, 7)).toEqual({ reached: true });
    expect(winState(wins[3], 12, 12)).toEqual({ reached: false, inDays: 2 });
    expect(nextWin(wins, 12, 12)).toEqual({ win: wins[3], inDays: 2 });
  });

  it('keeps reached wins after a slip and restarts the countdown', () => {
    // best run 10 days, slipped, now 1 day into a new run
    expect(winState(wins[2], 10, 1)).toEqual({ reached: true });
    expect(winState(wins[3], 10, 1)).toEqual({ reached: false, inDays: 13 });
  });

  it('never counts down with 1: the copy only has plural lines', () => {
    expect(pluralCount(1)).toBe(2);
    expect(pluralCount(0.2)).toBe(2);
    expect(pluralCount(2.1)).toBe(3);
    // whole days only (no hours known): 1 day left shows as 2
    expect(winState(wins[1], 2, 2)).toEqual({ reached: false, inDays: 2 });
    // a 20-minute win and an 8-hour win, counted in hours of the current run
    expect(winState({ days: 20 / 1440 }, 0, 0, 0)).toEqual({ reached: false, inDays: 2, inHours: 2 });
    expect(winState({ days: 8 / 24 }, 0, 0, 7)).toEqual({ reached: false, inDays: 2, inHours: 2 });
    expect(winState({ days: 8 / 24 }, 0, 0, 3)).toEqual({ reached: false, inDays: 2, inHours: 5 });
    expect(winState({ days: 8 / 24 }, 0, 0, 8)).toEqual({ reached: true });
    for (let h = 0; h < 24 * 31; h++) {
      for (const w of wins) {
        const st = winState(w, Math.floor(h / 24), Math.floor(h / 24), h);
        if (!st.reached) expect(Math.min(st.inDays, st.inHours ?? st.inDays)).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it('counts in hours for the last day before a win, and in days before that', () => {
    // 3-day win: 24 hours left, then 25 hours left, then 49
    expect(winState(wins[1], 2, 2, 48)).toEqual({ reached: false, inDays: 2, inHours: 24 });
    expect(winState(wins[1], 1, 1, 47)).toEqual({ reached: false, inDays: 2 });
    expect(winState(wins[1], 0, 0, 23)).toEqual({ reached: false, inDays: 3 });
    expect(nextWin(wins, 0, 0, 20)).toEqual({ win: wins[0], inDays: 2, inHours: 4 });
  });

  it('labels a coming win in hours when it is hours away, never in days', () => {
    const t = { days: 'Next health win in [N] days.', hours: 'In [hours] hours' };
    expect(comingLabel({ inDays: 2, inHours: 4 }, t)).toBe('In 4 hours');
    expect(comingLabel({ inDays: 5 }, t)).toBe('Next health win in 5 days.');
  });

  it('groups wins by time, earliest first (the order the body heals)', () => {
    const groups = groupWins(wins);
    expect(groups.map((g) => g.when)).toEqual(['1 day', '3 days', '1 week', '2 weeks', '1 month']);
    expect(groups[groups.length - 1].wins).toHaveLength(2);
  });

  it('returns null when every win is reached', () => {
    expect(nextWin(wins, 40, 40)).toBeNull();
  });
});

describe('badges and milestones', () => {
  const badges = [
    { id: 'program-1', group: 'program' as const, day: 1 },
    { id: 'program-7', group: 'program' as const, day: 7 },
    { id: 'milestone-3', group: 'milestone' as const, day: 3 },
    { id: 'milestone-30', group: 'milestone' as const, day: 30 },
  ];
  it('earns program badges by finished days and milestones by best run', () => {
    expect([...earnedBadges(badges, [0, 1], 3)].sort()).toEqual(['milestone-3', 'program-1']);
  });
  it('lists milestones not yet shown', () => {
    expect(pendingMilestones(8, [1])).toEqual([3, 7]);
  });
});

describe('daily check-in rules (first match wins)', () => {
  const ok = { mood: 'ok', sleep: 'ok', cravings: 'none', used: false } as const;
  const today = '2026-12-16';
  const bad = (date: string): CheckInRecord => ({ ...ok, sleep: 'badly', date });

  it('Yes to drinking opens the slip flow before anything else', () => {
    expect(checkInOutcome({ ...ok, used: true, mood: 'hard' }, [], today)).toBe('slip');
  });
  it('Hard or Strong opens the SOS script', () => {
    expect(checkInOutcome({ ...ok, mood: 'hard' }, [], today)).toBe('sos');
    expect(checkInOutcome({ ...ok, cravings: 'strong' }, [], today)).toBe('sos');
  });
  it('Badly 3 nights in a row shows the sleep message', () => {
    const history = [bad('2026-12-14'), bad('2026-12-15')];
    expect(threeBadNights('badly', history, today)).toBe(true);
    expect(checkInOutcome({ ...ok, sleep: 'badly' }, history, today)).toBe('badNights');
  });
  it('does not count nights that are not in a row', () => {
    expect(threeBadNights('badly', [bad('2026-12-13'), bad('2026-12-15')], today)).toBe(false);
  });
  it('A few cravings and the default reply', () => {
    expect(checkInOutcome({ ...ok, cravings: 'few' }, [], today)).toBe('fewCravings');
    expect(checkInOutcome(ok, [], today)).toBe('default');
  });
  it('shows the "I feel unwell" link on Days 8 to 14 only', () => {
    expect(showsUnwellLink(7)).toBe(false);
    expect(showsUnwellLink(8)).toBe(true);
    expect(showsUnwellLink(14)).toBe(true);
    expect(showsUnwellLink(15)).toBe(false);
  });
});

describe('copy helpers', () => {
  it('fills placeholders and leaves unknown ones', () => {
    expect(fill('Day [day X] free', { 'day X': 12 })).toBe('Day 12 free');
    expect(fill('Hi [first name]', {})).toBe('Hi [first name]');
  });
  it('strips and lists source tags', () => {
    const t = 'It causes cancer [WHO 2023]. It raises blood pressure [NHS].';
    expect(stripSources(t)).toBe('It causes cancer. It raises blood pressure.');
    expect(stripSources('A [NICE NG209]. B [Parrott 1999] C [Taylor et al. 2014 BMJ]')).toBe('A. B C');
    expect(stripSources('[day X], [Day 7 date], [N] days, [Clinic or Helpline]')).toBe('[day X], [Day 7 date], [N] days, [Clinic or Helpline]');
    expect(sourcesOf('x [NHS] y [US Surgeon General 2006]')).toEqual(['NHS', 'US Surgeon General 2006']);
    expect(sourcesOf(t)).toEqual(['WHO 2023', 'NHS']);
  });
  it('strips pause markers', () => {
    expect(stripPauses('Breathe in slowly. (pause) And out. (pause 3s)')).toBe('Breathe in slowly. And out.');
  });
  it('builds the reasons strip for two, one or no reasons', () => {
    const two = 'You stop for [reason 1] and [reason 2].';
    const one = 'You stop for [reason 1].';
    expect(reasonsStrip(['my kids', 'my sleep', 'money'], two, one)).toBe('You stop for my kids and my sleep.');
    expect(reasonsStrip(['my kids', ' '], two, one)).toBe('You stop for my kids.');
    expect(reasonsStrip([], two, one)).toBeNull();
  });
});
