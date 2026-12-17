import { app, generated } from '@/content';

import { DAYS, dayMinutes, resumeIndex } from './steps';

const ALL_DAYS = [0, 1, 2, 3, 4, 5, 6, 7] as const;

describe('lesson steps', () => {
  it('has a Today card for every day', () => {
    for (const d of [0, 1, 2, 3, 4, 5, 6, 7] as const) {
      expect(app.dayCards.find((c) => c.day === d)).toBeDefined();
      expect(DAYS[d].length).toBeGreaterThan(2);
    }
  });

  it('gives every video its real length from the scene table, rounded to the minute', () => {
    const videos = ALL_DAYS.flatMap((d) => DAYS[d]).filter((s) => s.kind === 'video');
    expect(videos.length).toBeGreaterThan(0);
    for (const v of videos) {
      const seconds = generated.videoCopies[v.ref as generated.VideoId].scenes.reduce((sum, sc) => sum + sc.seconds, 0);
      expect({ id: v.id, minutes: v.minutes }).toEqual({ id: v.id, minutes: Math.round(seconds / 60) });
    }
  });

  it('counts 2 minutes for the diary and 1 for a day-complete screen', () => {
    for (const d of ALL_DAYS) {
      for (const s of DAYS[d]) {
        if (s.kind === 'diary') expect(s.minutes).toBe(2);
        if (s.kind === 'complete') expect(s.minutes).toBe(1);
        expect(Number.isInteger(s.minutes) && s.minutes >= 1).toBe(true);
      }
    }
  });

  it('shows the sum of its steps as the day estimate, never more than the 30 minutes Welcome promises', () => {
    // Real totals today: Day 0 about 22 min, Days 1 to 7 between 10 and 22 min.
    expect(ALL_DAYS.map((d) => dayMinutes(d))).toEqual([22, 10, 13, 11, 10, 11, 17, 22]);
    for (const d of ALL_DAYS) {
      expect(dayMinutes(d)).toBe(DAYS[d].reduce((sum, s) => sum + s.minutes, 0));
      expect(dayMinutes(d)).toBeLessThanOrEqual(30);
    }
  });

  it('ends every day with its completion screen (Day 7 with the safety and tonight cards after it)', () => {
    for (const d of [0, 1, 2, 3, 4, 5, 6] as const) expect(DAYS[d][DAYS[d].length - 1].kind).toBe('complete');
    expect(DAYS[7].map((s) => s.kind).slice(-3)).toEqual(['celebration', 'staySafe', 'tonight']);
  });
});

describe('lesson resume', () => {
  it.each([-1, 2.5, Number.NaN, Infinity, DAYS[7].length])('starts at the safety check for an invalid index (%s)', (index) => {
    expect(resumeIndex(7, index)).toBe(0);
  });

  it('keeps a valid step', () => {
    expect(resumeIndex(7, 4)).toBe(4);
  });
});
