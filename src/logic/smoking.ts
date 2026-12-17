/**
 * Day 0 rules: products (0.1b), the smoking score (0.2), the safety route (0.3 -> 0.4a / 0.4b)
 * and the age gate (0.0a). Pure functions only.
 *
 * Smoking score (0.2): the Heaviness of Smoking Index [Heatherton 1989].
 *  Question 1, time to first use after waking, options in score order 0 to 3.
 *  Question 2, uses per day, options in score order 0 to 3.
 *  Question 3, times tried to stop before, is not scored.
 * Score = Q1 + Q2 (0 to 6). Bands 0 to 2, 3 to 4, 5 to 6. The band changes the reply only.
 *
 * Safety (0.3): six yes or no questions. Any Yes sends the user to 0.4b ("Talk to a doctor first").
 * Nicotine withdrawal is not dangerous, so the route never locks a day (docs/SCOPE.md).
 */
export type SmokingAnswers = readonly [number, number, number];
export type SmokingBand = 'low' | 'medium' | 'high';
export type SafetyRoute = 'safe' | 'doctor';

export const SAFETY_QUESTION_COUNT = 6;
/** 1-based safety question numbers. */
export const Q_PREGNANT = 1;
export const Q_HEART = 2;
export const Q_MENTAL_HEALTH = 3;
export const Q_EPILEPSY = 4;
export const Q_MEDICINE = 5;
export const Q_OTHER_DRUGS = 6;

/** Product ids for screen 0.1b, in the order of the copy. 'none' is "None of these". */
export const PRODUCTS = ['cigarettes', 'vapes', 'heated', 'shisha', 'midwakh', 'rolling', 'none'] as const;
export type Product = (typeof PRODUCTS)[number];

/** "None of these" alone: LastPuff is for people who smoke or vape. */
export function isNonUser(products: readonly string[]): boolean {
  const real = products.filter((p) => p !== 'none');
  return real.length === 0 && products.includes('none');
}

/** Ticking a product clears "None of these", and ticking "None of these" clears the rest. */
export function toggleProduct(current: readonly string[], p: Product): string[] {
  if (p === 'none') return current.includes('none') ? [] : ['none'];
  const rest = current.filter((x) => x !== 'none');
  return rest.includes(p) ? rest.filter((x) => x !== p) : [...rest, p];
}

/** Smokes and vapes: a dual user quits both. */
export const isDualUser = (products: readonly string[]) =>
  products.includes('vapes') && products.some((p) => p !== 'vapes' && p !== 'none');

function assertOption(i: number) {
  if (!Number.isInteger(i) || i < 0 || i > 3) throw new RangeError(`Smoking answer out of range: ${i}`);
}

export function smokingScore(answers: SmokingAnswers): number {
  answers.forEach(assertOption);
  return answers[0] + answers[1];
}

export function smokingBand(score: number): SmokingBand {
  if (score <= 2) return 'low';
  if (score <= 4) return 'medium';
  return 'high';
}

export function safetyRoute(safety: readonly boolean[]): SafetyRoute {
  if (safety.length !== SAFETY_QUESTION_COUNT) {
    throw new RangeError(`Expected ${SAFETY_QUESTION_COUNT} safety answers, got ${safety.length}`);
  }
  return safety.some(Boolean) ? 'doctor' : 'safe';
}

export const isPregnant = (safety: readonly boolean[] | undefined) => Boolean(safety?.[Q_PREGNANT - 1]);
/** 0.4b top lines, one per Yes answer, in question order. */
export function doctorReasons(safety: readonly boolean[]): number[] {
  return safety.map((yes, i) => (yes ? i + 1 : 0)).filter(Boolean);
}

/** Age gate for screen 0.0a: 18 or over on `now`. */
export function isAdult(dob: { day: number; month: number; year: number }, now: Date): boolean {
  const { day, month, year } = dob;
  const valid = new Date(year, month - 1, day);
  if (valid.getFullYear() !== year || valid.getMonth() !== month - 1 || valid.getDate() !== day) {
    throw new RangeError('Invalid date of birth');
  }
  if (valid.getTime() > now.getTime()) throw new RangeError('Date of birth is in the future');
  let age = now.getFullYear() - year;
  const hadBirthday = now.getMonth() > month - 1 || (now.getMonth() === month - 1 && now.getDate() >= day);
  if (!hadBirthday) age -= 1;
  return age >= 18;
}

/** Vape-only users: every product they ticked is a vape or heated tobacco (screen 0.1b). */
export const isVapeOnly = (products: readonly string[]) =>
  products.length > 0 && products.every((p) => p === 'vapes' || p === 'heated');

/** 0.1c answer order: switched from smoking, never smoked, still smokes now and then. */
export const EVER_SMOKED = ['switched', 'never', 'both'] as const;
export type EverSmoked = (typeof EVER_SMOKED)[number];
