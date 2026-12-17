import { breathAt, BREATH_ROUNDS, ROUND_SECONDS, TOTAL_SECONDS } from './breathing';

describe('4-7-8 breathing', () => {
  it('is 4 rounds of 19 seconds', () => {
    expect(ROUND_SECONDS).toBe(19);
    expect(BREATH_ROUNDS).toBe(4);
    expect(TOTAL_SECONDS).toBe(76);
  });
  it('breathes in for 4, holds for 7, breathes out for 8', () => {
    expect(breathAt(0)).toMatchObject({ phase: 'in', count: 1, round: 1, phaseStart: true });
    expect(breathAt(3)).toMatchObject({ phase: 'in', count: 4 });
    expect(breathAt(4)).toMatchObject({ phase: 'hold', count: 1, phaseStart: true });
    expect(breathAt(10)).toMatchObject({ phase: 'hold', count: 7 });
    expect(breathAt(11)).toMatchObject({ phase: 'out', count: 1, phaseSeconds: 8 });
    expect(breathAt(18)).toMatchObject({ phase: 'out', count: 8 });
    expect(breathAt(19)).toMatchObject({ phase: 'in', round: 2, count: 1 });
  });
  it('stays on the last second at the end', () => {
    expect(breathAt(500)).toMatchObject({ phase: 'out', round: 4, count: 8 });
  });
});
