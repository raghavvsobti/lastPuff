/**
 * Daily check-in replies (the first match wins):
 *  1. Q4 "Did you smoke or vape?" = Yes -> slip flow
 *  2. Q1 = Hard, or Q3 = Strong        -> "Let's ride this one together." + main craving script
 *  3. Q2 = Badly on 10 of 14 nights    -> the 6.3 "2 weeks of poor sleep" message
 *  4. Q2 = Badly for 3 days in a row   -> the 6.3 "3 bad nights" message
 *  5. Q3 = A few                       -> "A few cravings is normal..."
 *  6. Anything else                    -> "Day [day X] free. Nice work. See you tomorrow."
 */
export type Mood = 'great' | 'ok' | 'hard';
export type Sleep = 'well' | 'ok' | 'badly';
export type Cravings = 'none' | 'few' | 'strong';

export interface CheckInAnswers {
  mood: Mood;
  sleep: Sleep;
  cravings: Cravings;
  /** Q4: smoked or vaped since the last check-in. Older saves call it `drank`. */
  used: boolean;
}

export interface CheckInRecord extends CheckInAnswers {
  date: string; // local date key
}

export type CheckInOutcome = 'slip' | 'sos' | 'twoWeeks' | 'badNights' | 'fewCravings' | 'default';

/** True when today's answer plus the two previous days in a row are all "Badly". */
export function threeBadNights(today: Sleep, history: readonly CheckInRecord[], todayKey: string): boolean {
  if (today !== 'badly') return false;
  const byDate = new Map(history.map((r) => [r.date, r.sleep]));
  const prev = (key: string, n: number) => {
    const [y, m, d] = key.split('-').map(Number);
    const dt = new Date(y, m - 1, d - n);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  };
  return byDate.get(prev(todayKey, 1)) === 'badly' && byDate.get(prev(todayKey, 2)) === 'badly';
}

/** True when today plus the previous 13 days hold 10 or more "Badly" nights. */
export function twoWeeksPoorSleep(today: Sleep, history: readonly CheckInRecord[], todayKey: string): boolean {
  const [y, m, d] = todayKey.split('-').map(Number);
  const keys = new Set(
    Array.from({ length: 13 }, (_, n) => {
      const dt = new Date(y, m - 1, d - n - 1);
      return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
    }),
  );
  const bad = history.filter((r) => keys.has(r.date) && r.sleep === 'badly').length + (today === 'badly' ? 1 : 0);
  return bad >= 10;
}

export function checkInOutcome(a: CheckInAnswers, history: readonly CheckInRecord[], todayKey: string): CheckInOutcome {
  if (a.used) return 'slip';
  if (a.mood === 'hard' || a.cravings === 'strong') return 'sos';
  if (twoWeeksPoorSleep(a.sleep, history, todayKey)) return 'twoWeeks';
  if (threeBadNights(a.sleep, history, todayKey)) return 'badNights';
  if (a.cravings === 'few') return 'fewCravings';
  return 'default';
}

/** The "I feel unwell" link shows on check-ins on Days 8 to 14 (days free 1 to 7). */
export function showsUnwellLink(programDay: number): boolean {
  return programDay >= 8 && programDay <= 14;
}
