import {
  doctorReasons,
  isAdult,
  isDualUser,
  isNonUser,
  isPregnant,
  safetyRoute,
  smokingBand,
  smokingScore,
  toggleProduct,
  isVapeOnly,
} from './smoking';

const no6 = [false, false, false, false, false, false];

describe('smoking score (Heaviness of Smoking Index)', () => {
  it('adds questions 1 and 2 only', () => {
    expect(smokingScore([3, 3, 3])).toBe(6);
    expect(smokingScore([0, 0, 3])).toBe(0);
    expect(smokingScore([2, 1, 0])).toBe(3);
  });
  it('rejects out-of-range answers', () => {
    expect(() => smokingScore([4, 0, 0])).toThrow(RangeError);
    expect(() => smokingScore([0, -1, 0])).toThrow(RangeError);
    expect(() => smokingScore([0, 0, 1.5])).toThrow(RangeError);
  });
  it.each([
    [0, 'low'], [2, 'low'], [3, 'medium'], [4, 'medium'], [5, 'high'], [6, 'high'],
  ] as const)('score %i is %s', (score, band) => expect(smokingBand(score)).toBe(band));
});

describe('products', () => {
  it('"None of these" alone is a non-user', () => {
    expect(isNonUser(['none'])).toBe(true);
    expect(isNonUser([])).toBe(false);
    expect(isNonUser(['cigarettes'])).toBe(false);
  });
  it('none and real products exclude each other', () => {
    expect(toggleProduct(['cigarettes'], 'none')).toEqual(['none']);
    expect(toggleProduct(['none'], 'vapes')).toEqual(['vapes']);
    expect(toggleProduct(['vapes', 'shisha'], 'vapes')).toEqual(['shisha']);
    expect(toggleProduct(['none'], 'none')).toEqual([]);
  });
  it('a dual user vapes and uses another product', () => {
    expect(isDualUser(['vapes', 'cigarettes'])).toBe(true);
    expect(isDualUser(['vapes'])).toBe(false);
    expect(isDualUser(['cigarettes', 'midwakh'])).toBe(false);
  });
});

describe('safety route', () => {
  it('is safe when every answer is No', () => expect(safetyRoute(no6)).toBe('safe'));
  it.each([0, 1, 2, 3, 4, 5])('any Yes (question %i) sends the user to a doctor', (i) => {
    const a = [...no6]; a[i] = true;
    expect(safetyRoute(a)).toBe('doctor');
  });
  it('needs exactly 6 answers', () => {
    expect(() => safetyRoute([false])).toThrow(RangeError);
    expect(() => safetyRoute([...no6, false])).toThrow(RangeError);
  });
  it('question 1 is the pregnancy flag', () => {
    expect(isPregnant([true, false, false, false, false, false])).toBe(true);
    expect(isPregnant(no6)).toBe(false);
    expect(isPregnant(undefined)).toBe(false);
  });
  it('lists the Yes questions in order', () => expect(doctorReasons([false, true, false, true, false, false])).toEqual([2, 4]));
});

describe('age gate', () => {
  const now = new Date(2026, 11, 17);
  it('is 18 on the birthday', () => expect(isAdult({ day: 17, month: 12, year: 2008 }, now)).toBe(true));
  it('is 17 the day before', () => expect(isAdult({ day: 18, month: 12, year: 2008 }, now)).toBe(false));
  it('rejects bad dates', () => {
    expect(() => isAdult({ day: 31, month: 2, year: 2000 }, now)).toThrow(RangeError);
    expect(() => isAdult({ day: 1, month: 1, year: 2030 }, now)).toThrow(RangeError);
  });
});

describe('isVapeOnly', () => {
  it('is true only when every ticked product is a vape or heated tobacco', () => {
    expect(isVapeOnly(['vapes'])).toBe(true);
    expect(isVapeOnly(['vapes', 'heated'])).toBe(true);
    expect(isVapeOnly(['vapes', 'cigarettes'])).toBe(false);
    expect(isVapeOnly([])).toBe(false);
  });
});
