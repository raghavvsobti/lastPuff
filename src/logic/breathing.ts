/**
 * 4-7-8 breathing (screen 6.2): breathe in for 4, hold for 7, breathe out for 8.
 * Four rounds, 19 seconds each, 76 seconds in all.
 */
export const BREATH_ROUNDS = 4;
export const BREATH_PHASES = [
  { id: 'in', seconds: 4 },
  { id: 'hold', seconds: 7 },
  { id: 'out', seconds: 8 },
] as const;
export type BreathPhase = (typeof BREATH_PHASES)[number]['id'];
export const ROUND_SECONDS = BREATH_PHASES.reduce((s, p) => s + p.seconds, 0);
export const TOTAL_SECONDS = ROUND_SECONDS * BREATH_ROUNDS;

/** Where the guide is after `tick` whole seconds. `count` runs 1 to the phase length. */
export function breathAt(tick: number): { phase: BreathPhase; round: number; count: number; phaseSeconds: number; phaseStart: boolean } {
  const t = Math.min(Math.max(0, Math.floor(tick)), TOTAL_SECONDS - 1);
  const round = Math.floor(t / ROUND_SECONDS) + 1;
  let inRound = t % ROUND_SECONDS;
  for (const p of BREATH_PHASES) {
    if (inRound < p.seconds) return { phase: p.id, round, count: inRound + 1, phaseSeconds: p.seconds, phaseStart: inRound === 0 };
    inRound -= p.seconds;
  }
  /* istanbul ignore next */
  throw new Error('unreachable');
}
