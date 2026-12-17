import {
  d5Triggered,
  d6Triggered,
  d7Allowed,
  d7Triggered,
  D7_REPEAT_MS,
  day7Locked,
  diaryNext,
  hidesLastPuffOption,
  noSmokeDay7,
  phq2Score,
  pregnancyFlag,
  routeKind,
  showsMoodCard,
  skipsDiary,
  type DiaryEntry,
} from './safety';

const no6 = [false, false, false, false, false, false];
const yes = (q: number) => no6.map((_, i) => i === q - 1);

describe('route and pregnancy flag', () => {
  it('all No is safe', () => expect(routeKind({ answers: no6 })).toBe('safe'));
  it('any Yes is doctor', () => [1, 2, 3, 4, 5, 6].forEach((q) => expect(routeKind({ answers: yes(q) })).toBe('doctor')));
  it('question 1 sets the single pregnancy flag', () => {
    expect(pregnancyFlag({ answers: yes(1) })).toBe('pregnant');
    expect(pregnancyFlag({ answers: yes(3) })).toBe('none');
  });
  it('question 2 sets the stop-now flag, and pregnancy wins when both are yes', () => {
    expect(pregnancyFlag({ answers: yes(2) })).toBe('stop_now');
    expect(pregnancyFlag({ answers: no6.map((_, i) => i < 2) })).toBe('pregnant');
    expect(noSmokeDay7({ flag: 'stop_now' })).toBe(true);
  });
  it('rejects the wrong number of answers', () => expect(() => pregnancyFlag({ answers: [true] })).toThrow(RangeError));
});

describe('PHQ-2', () => {
  it('adds both answers', () => expect(phq2Score(1, 2)).toBe(3));
  it('shows the mood card at 3 or more', () => {
    expect(showsMoodCard(1, 1)).toBe(false);
    expect(showsMoodCard(0, 3)).toBe(true);
  });
  it('rejects bad answers', () => expect(() => phq2Score(4, 0)).toThrow(RangeError));
});

describe('Day 7', () => {
  it('is never locked', () => expect(day7Locked()).toBe(false));
  it('is no-smoke for pregnancy, a redo or a choice', () => {
    expect(noSmokeDay7({ flag: 'pregnant' })).toBe(true);
    expect(noSmokeDay7({ flag: 'none', redo: true })).toBe(true);
    expect(noSmokeDay7({ flag: 'none', chosenNoSmoke: true })).toBe(true);
    expect(noSmokeDay7({ flag: 'none' })).toBe(false);
    expect(hidesLastPuffOption({ flag: 'pregnant' })).toBe(true);
  });
  it('a redo skips the diary on Days 6 and 7 only', () => {
    expect(skipsDiary(6, true)).toBe(true);
    expect(skipsDiary(7, true)).toBe(true);
    expect(skipsDiary(5, true)).toBe(false);
    expect(skipsDiary(6, false)).toBe(false);
  });
});

const e = (x: Partial<DiaryEntry>): DiaryEntry => ({ loggedAt: 0, used: true, count: 10, ...x });

describe('smoking diary rules', () => {
  it('D.5 shows every time chest pain or trouble breathing is ticked', () => {
    expect(d5Triggered(e({ flags: ['chest_breath'] }))).toBe(true);
    expect(d5Triggered(e({ flags: ['cough'] }))).toBe(false);
  });
  it('D.6 starts on Day 4 above 1.5 times normal', () => {
    expect(d6Triggered({ day: 3, diaryUses: 100, usesPerDay: 10, daysSinceDay0: 3 })).toBe(false);
    expect(d6Triggered({ day: 4, diaryUses: 61, usesPerDay: 10, daysSinceDay0: 4 })).toBe(true);
    expect(d6Triggered({ day: 4, diaryUses: 60, usesPerDay: 10, daysSinceDay0: 4 })).toBe(false);
    expect(d6Triggered({ day: 5, diaryUses: 99, usesPerDay: 0, daysSinceDay0: 5 })).toBe(false);
  });
  it('D.7 needs low mood on two logs in a row', () => {
    expect(d7Triggered([e({ mood: 2 }), e({ flags: ['low'] })])).toBe(true);
    expect(d7Triggered([e({ mood: 2 }), e({ mood: 3 })])).toBe(false);
    expect(d7Triggered([e({ mood: 1 })])).toBe(false);
  });
  it('D.7 repeats at most once a week', () => {
    expect(d7Allowed(undefined, 5)).toBe(true);
    expect(d7Allowed(0, D7_REPEAT_MS - 1)).toBe(false);
    expect(d7Allowed(0, D7_REPEAT_MS)).toBe(true);
  });
  it('picks the first matching reply in copy order', () => {
    const base = { day: 5, usesPerDay: 10, daysSinceDay0: 5, now: 0 };
    expect(diaryNext({ ...base, entries: [] })).toBe('saved');
    expect(diaryNext({ ...base, entries: [e({ flags: ['chest_breath'], count: 100 })] })).toBe('D5');
    expect(diaryNext({ ...base, entries: [e({ count: 80 })] })).toBe('D6');
    expect(diaryNext({ ...base, d6Shown: true, entries: [e({ count: 80, mood: 1 }), e({ mood: 1 })] })).toBe('D7');
    expect(diaryNext({ ...base, entries: [e({ stressBefore: 7, stressAfter: 4 })] })).toBe('calmer');
    expect(diaryNext({ ...base, entries: [e({ stressBefore: 4, stressAfter: 4 })] })).toBe('notCalmer');
    expect(diaryNext({ ...base, entries: [e({ used: false, count: undefined })] })).toBe('saved');
  });
});
