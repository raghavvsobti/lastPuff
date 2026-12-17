/**
 * Money maths (screen 4.1 and the Progress tab), from the dev notes in the copy.
 *  - Money per year = money per week x 52.14
 *  - Money in 10 years = money per year x 10
 *  - Hours per year = uses per day x 365 x minutes per use / 60
 *    (5, 10, 15 or 20 minutes per use are team estimates; shown with "about")
 *  - Days per year = hours per year / 24, rounded down
 *  - Example total = example pack price / 2 x 365 (half a pack a day)
 *  - Cigarettes not smoked = uses per day x days free
 *  - Money saved = money per week / 7 x days free
 */
export const WEEKS_PER_YEAR = 52.14;

/** Minutes per use for each answer to the 4.1 small question (5 / 10 / 15 / more than 15). */
export const MINUTES_PER_USE = [5, 10, 15, 20] as const;

export function moneyPerYear(costPerWeek: number): number {
  return costPerWeek * WEEKS_PER_YEAR;
}

export function moneyInTenYears(costPerWeek: number): number {
  return moneyPerYear(costPerWeek) * 10;
}

export function hoursPerYear(usesPerDay: number, minutesAnswer: number | undefined): number {
  const minutes = minutesAnswer === undefined ? 0 : (MINUTES_PER_USE[minutesAnswer] ?? 0);
  return (usesPerDay * 365 * minutes) / 60;
}

export function daysPerYear(hours: number): number {
  return Math.floor(hours / 24);
}

export function exampleTotal(examplePackPrice: number): number {
  return (examplePackPrice / 2) * 365;
}

export function usesNotTaken(usesPerDay: number, daysFree: number): number {
  return Math.floor(usesPerDay * daysFree);
}

export function moneySaved(costPerWeek: number, daysFree: number): number {
  return (costPerWeek / 7) * daysFree;
}

export type GoalState =
  | { kind: 'none' }
  | { kind: 'noPrice' }
  | { kind: 'progress'; percent: number }
  | { kind: 'reached' };

export function goalState(goal: { text: string; price?: number } | undefined, saved: number): GoalState {
  if (!goal?.text) return { kind: 'none' };
  if (!goal.price || goal.price <= 0) return { kind: 'noPrice' };
  if (saved >= goal.price) return { kind: 'reached' };
  return { kind: 'progress', percent: Math.floor((saved / goal.price) * 100) };
}

export function formatMoney(amount: number, currency: string, locale?: string): string {
  try {
    return new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount);
  } catch {
    return `${Math.round(amount).toLocaleString(locale)} ${currency}`;
  }
}

/** 4.1 for vape-only users: pick-ups per year = uses per day × 365. */
export function pickUpsPerYear(usesPerDay: number): number {
  return Math.max(0, Math.round(usesPerDay * 365));
}
