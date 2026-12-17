/**
 * Safety rules from the approved copy and exercises_integration.md: the route
 * (0.4a or 0.4b), the single pregnancy flag, the PHQ-2 mood score, the no-smoke
 * Day 7 and the smoking-diary rules D.5 to D.7.
 *
 * Nicotine withdrawal is not dangerous [NHS], so nothing here locks a day.
 * Pure functions only, so every path is covered by Jest.
 */
import { isPregnant, Q_HEART, safetyRoute, SAFETY_QUESTION_COUNT } from './smoking';

export const SAFETY_QUESTIONS = SAFETY_QUESTION_COUNT;

/** 0.4a ("Good news") or 0.4b ("Talk to a doctor first"). */
export type RouteKind = 'safe' | 'doctor';
/**
 * The stop-now flags. 'pregnant' (Question 1) and 'stop_now' (Question 2: heart disease, or a recent
 * heart attack or stroke). A user with either flag is never told to keep smoking or vaping.
 * A user with both sees the pregnancy lines.
 */
export type PregnancyFlag = 'none' | 'pregnant' | 'stop_now';

export interface SafetyInput {
  /** Six yes/no answers, true = Yes. */
  answers: readonly boolean[];
}

export function routeKind({ answers }: SafetyInput): RouteKind {
  return safetyRoute(answers);
}

export function pregnancyFlag({ answers }: SafetyInput): PregnancyFlag {
  if (answers.length !== SAFETY_QUESTIONS) throw new RangeError(`Expected ${SAFETY_QUESTIONS} safety answers, got ${answers.length}`);
  if (isPregnant(answers)) return 'pregnant';
  return answers[Q_HEART - 1] ? 'stop_now' : 'none';
}

/* ---------- PHQ-2 (screen 0.3b) ---------- */

/** Each answer is its option index: Not at all 0, On some days 1, More than half the days 2, Nearly every day 3. */
export function phq2Score(a: number, b: number): number {
  for (const x of [a, b]) if (!Number.isInteger(x) || x < 0 || x > 3) throw new RangeError(`PHQ-2 answer out of range: ${x}`);
  return a + b;
}

/** A total of 3 or more shows the mood card. It never changes the 0.4a or 0.4b route. */
export const showsMoodCard = (a: number, b: number) => phq2Score(a, b) >= 3;

/* ---------- Day 7 ---------- */

/** Day 7 is never locked, for any user (docs/SCOPE.md). Kept as a function so the rule is tested. */
export function day7Locked(): boolean {
  return false;
}

/** Day 7 uses the no-smoke version for the pregnancy flag, on a redo after a slip, and when the user chose it. */
export function noSmokeDay7(opts: { flag: PregnancyFlag; redo?: boolean; chosenNoSmoke?: boolean }): boolean {
  return opts.flag !== 'none' || Boolean(opts.redo) || Boolean(opts.chosenNoSmoke);
}

/** "Do it with a last puff" and the Day 6 "one cigarette" checklist item are hidden in these cases. */
export const hidesLastPuffOption = noSmokeDay7;

/** Redo days skip the smoking diary and "Yesterday's task": the daily check-in covers smoking. */
export function skipsDiary(day: number, redo?: boolean): boolean {
  return Boolean(redo) && (day === 6 || day === 7);
}

/* ---------- Smoking diary rules D.5 to D.7 ---------- */

export interface DiaryEntry {
  loggedAt: number;
  used: boolean;
  /** 1 to 61 (61 = "More than 60"). */
  count?: number;
  stressBefore?: number;
  stressAfter?: number;
  /** Slider 3, 0 = awful, 10 = great. */
  mood?: number;
  /** D.4 chips: slept_badly, anxious, low, cough, chest_breath, none. */
  flags?: readonly string[];
}

/** D.5 (are you okay?): shows every time "Chest pain or trouble breathing" is ticked. Never locks a day. */
export const d5Triggered = (entry: DiaryEntry) => Boolean(entry.flags?.includes('chest_breath'));

/** D.6 (using more before Day 7): from Day 4, uses logged since Day 0 above 1.5 times the user's normal. */
export function d6Triggered(opts: { day: number; diaryUses: number; usesPerDay: number; daysSinceDay0: number }): boolean {
  if (opts.day < 4 || opts.usesPerDay <= 0) return false;
  return opts.diaryUses > 1.5 * opts.usesPerDay * opts.daysSinceDay0;
}

const lowMood = (e: DiaryEntry) => (e.mood !== undefined && e.mood <= 2) || Boolean(e.flags?.includes('low'));

/** D.7 (mood check): mood of 2 or lower, or "Felt low", on two logs in a row. */
export function d7Triggered(entries: readonly DiaryEntry[]): boolean {
  const [prev, last] = entries.slice(-2);
  return Boolean(prev && last && lowMood(prev) && lowMood(last));
}

export const D7_REPEAT_MS = 7 * 24 * 3600e3;
/** D.7 repeats no more than once every 7 days. */
export function d7Allowed(lastShownAt: number | undefined, now: number): boolean {
  return lastShownAt === undefined || now - lastShownAt >= D7_REPEAT_MS;
}

/** The first matching D.4 reply, in the order of the copy. */
export type DiaryNext = 'D5' | 'D6' | 'D7' | 'calmer' | 'notCalmer' | 'saved';
export function diaryNext(opts: {
  entries: readonly DiaryEntry[];
  day: number;
  usesPerDay: number;
  daysSinceDay0: number;
  d6Shown?: boolean;
  d7LastShownAt?: number;
  now: number;
}): DiaryNext {
  const last = opts.entries[opts.entries.length - 1];
  if (!last) return 'saved';
  if (d5Triggered(last)) return 'D5';
  const diaryUses = opts.entries.reduce((s, e) => s + (e.used ? (e.count ?? 0) : 0), 0);
  if (!opts.d6Shown && d6Triggered({ day: opts.day, diaryUses, usesPerDay: opts.usesPerDay, daysSinceDay0: opts.daysSinceDay0 })) return 'D6';
  if (d7Triggered(opts.entries) && d7Allowed(opts.d7LastShownAt, opts.now)) return 'D7';
  if (last.stressBefore !== undefined && last.stressAfter !== undefined) {
    return last.stressAfter < last.stressBefore ? 'calmer' : 'notCalmer';
  }
  return 'saved';
}

/** Safety rule: no exercise before Day 7 may ask the user to cut down (D.6 only asks to go back to normal). */
export const COUNTS_AS_CUT_DOWN_PROMPT = /\b(smoke less|cut down on|cut back|fewer cigarettes|vape less)\b/i;
