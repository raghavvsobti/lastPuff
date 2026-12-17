/**
 * Body healing timeline and badges.
 *
 * Health wins unlock by days free. After a slip, wins already reached stay reached
 * (they follow the best run), and the countdown to the next one starts again from
 * the current run ("In [N] days").
 */
import { fill } from './copy';

export interface WinLike {
  days: number;
}

/**
 * The copy only has plural countdown lines ("In [N] days", "In [hours] hours",
 * "Next health win in [N] days."), so a count of 1 is never shown: every countdown
 * is rounded up to at least 2. Rounding up never claims a win before it is reached.
 */
export const MIN_COUNT = 2;

/** A countdown number that is safe next to a plural noun: a whole number, 2 or more. */
export function pluralCount(n: number): number {
  return Math.max(MIN_COUNT, Math.ceil(n));
}

/**
 * `inDays` and `inHours` are display counts (see pluralCount). `inHours` is set when the
 * win is less than a day away; show it instead of `inDays` ("In [hours] hours").
 */
export type WinState = { reached: true } | { reached: false; inDays: number; inHours?: number };

/**
 * Wins under a day (20 minutes, 8 hours) count in hours of the current run.
 * `currentHours` is the hours free in the current run; omit it to count whole days only.
 */
export function winState(win: WinLike, best: number, current: number, currentHours?: number): WinState {
  if (win.days <= best) return { reached: true };
  if (currentHours === undefined) return { reached: false, inDays: pluralCount(win.days - current) };
  const hoursLeft = win.days * 24 - currentHours;
  if (hoursLeft <= 0) return { reached: true };
  if (hoursLeft <= 24) return { reached: false, inDays: MIN_COUNT, inHours: pluralCount(hoursLeft) };
  return { reached: false, inDays: pluralCount(hoursLeft / 24) };
}

export function nextWin<T extends WinLike>(wins: readonly T[], best: number, current: number, currentHours?: number): { win: T; inDays: number; inHours?: number } | null {
  const sorted = [...wins].sort((a, b) => a.days - b.days);
  for (const w of sorted) {
    const st = winState(w, best, current, currentHours);
    if (!st.reached) return { win: w, inDays: st.inDays, inHours: st.inHours };
  }
  return null;
}

/**
 * The countdown label for a win that is not reached yet: the hours line when it is less
 * than a day away, else the days line. Templates come from the copy
 * ("In [hours] hours", "In [N] days").
 */
export function comingLabel(st: { inDays: number; inHours?: number }, templates: { days: string; hours: string }): string {
  return st.inHours !== undefined ? fill(templates.hours, { hours: st.inHours }) : fill(templates.days, { N: st.inDays });
}

/**
 * Wins grouped by their "When" label, newest group first
 * ("Wins grouped by time ... newest group at the top").
 */
export function groupWins<T extends WinLike & { when: string }>(wins: readonly T[]): { when: string; days: number; wins: T[] }[] {
  const groups = new Map<string, { when: string; days: number; wins: T[] }>();
  for (const w of wins) {
    const g = groups.get(w.when) ?? { when: w.when, days: w.days, wins: [] };
    g.wins.push(w);
    groups.set(w.when, g);
  }
  return [...groups.values()].sort((a, b) => a.days - b.days);
}

export const MILESTONE_DAYS = [1, 3, 7, 30, 90, 365] as const;

/** Program badges come from finished days; milestone badges from the best run. */
export function earnedBadges(
  badges: readonly { id: string; group: 'program' | 'milestone'; day: number }[],
  completedDays: readonly number[],
  best: number,
): Set<string> {
  const done = new Set(completedDays);
  return new Set(badges.filter((b) => (b.group === 'program' ? done.has(b.day) : best >= b.day)).map((b) => b.id));
}

/** Milestones reached but not yet shown ("Each opens the first time the app is opened after the milestone"). */
export function pendingMilestones(best: number, seen: readonly number[]): number[] {
  return MILESTONE_DAYS.filter((d) => best >= d && !seen.includes(d));
}
