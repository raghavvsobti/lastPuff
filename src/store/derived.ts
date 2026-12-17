/** Read-only values computed from the stored state. */
import { currentRegion } from '@/config/countries';
import { after, app, days, generated } from '@/content';
import { formatMoney, moneySaved, usesNotTaken } from '@/logic/money';
import { devToolsEnabled } from '@/logic/dev-unlock';
import { pregnancyFlag, routeKind, SAFETY_QUESTIONS, type SafetyInput } from '@/logic/safety';
import { isVapeOnly } from '@/logic/smoking';
import { currentDay, daysDone, programComplete, type ProgramState } from '@/logic/program';
import { bestStreak, daysFree, hoursFree, totalFreeDays } from '@/logic/streak';
import { earnedBadges, nextWin } from '@/logic/timeline';

import type { AppState } from './state';

/** Safety input from the stored answers, padded with No to the 6 questions. */
export function safetyInputOf(s: AppState): SafetyInput | undefined {
  if (!s.safety) return undefined;
  const answers = Array.from({ length: SAFETY_QUESTIONS }, (_, i) => Boolean(s.safety![i]));
  return { answers };
}

export function programState(s: AppState): ProgramState {
  const input = safetyInputOf(s);
  return {
    routeKind: input ? routeKind(input) : undefined,
    pregnancy: input ? pregnancyFlag(input) : undefined,
    completedAt: s.program.completedAt,
    route: s.route,
    day6ReopenedAt: s.program.day6ReopenedAt,
    // Ignored unless this build has developer tools on (never in production builds).
    devOpened: devToolsEnabled(process.env.EXPO_PUBLIC_DEV_TOOLS) ? s.program.devOpened : undefined,
  };
}

export function derive(s: AppState, now: number) {
  const program = programState(s);
  const region = currentRegion();
  const streak = { freeSince: s.freeSince, bankedFreeDays: s.bankedFreeDays, bestStreakDays: s.bestStreakDays };
  const free = daysFree(streak, now);
  const total = totalFreeDays(streak, now);
  const best = bestStreak(streak, now);
  const upd = s.numbers?.usesPerDay ?? 0;
  const cost = s.numbers?.costPerWeek ?? 0;
  // Money and cigarettes count every smoke-free day so far, slips included ("saved so far").
  const saved = moneySaved(cost, total);
  const completedDays = Object.keys(s.program.completedAt).map(Number);
  return {
    program,
    region,
    current: currentDay(program),
    complete: programComplete(program),
    afterMode: s.program.completedAt[7] !== undefined,
    daysDone: daysDone(program),
    daysFree: free,
    hoursFree: hoursFree(streak, now),
    totalFreeDays: total,
    bestStreak: best,
    hasSlipped: s.slips.length > 0,
    saved,
    savedText: formatMoney(saved, region.currency, region.locale),
    usesNotTaken: usesNotTaken(upd, total),
    nextWin: nextWin(after.healthWins, best, free, hoursFree(streak, now)),
    earned: earnedBadges(generated.badges, completedDays, best),
    // Default line is "No thanks, I don't smoke." (screen 5.2 dev note).
    noLine: s.noLine ?? (isVapeOnly(s.products ?? []) ? days.day5.sayNo.linesVapeOnly[0] : days.day5.sayNo.lines[0]),
  };
}

export const money = (amount: number) => {
  const r = currentRegion();
  return formatMoney(amount, r.currency, r.locale);
};

/** The Today card line, with the "fresh start" variant on a redo after a slip or with a pregnancy flag. */
export function dayLine(card: { day?: number; line: string; freshStartLine?: string }, s: AppState): string {
  const own = card.day !== undefined && isVapeOnly(s.products ?? []) ? app.dayCardsVapeOnly.line[card.day] : undefined;
  if (own) return own;
  if (!card.freshStartLine) return card.line;
  const input = safetyInputOf(s);
  return s.slipRedo || (input !== undefined && pregnancyFlag(input) !== 'none') ? card.freshStartLine : card.line;
}

/** The Today card title, with the vape-only variant where the copy has one. */
export function dayTitle(card: { day: number; title: string }, s: AppState): string {
  return (isVapeOnly(s.products ?? []) && app.dayCardsVapeOnly.title[card.day]) || card.title;
}
