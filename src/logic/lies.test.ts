import { liesFor } from './lies';
import { DAY } from './time';

describe('liesFor (2.2a)', () => {
  it('shows lies 1 to 15 to a cigarette smoker', () => {
    expect(liesFor(17, { products: ['cigarettes'] })).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]);
  });
  it('hides lie 8 and adds 16 and 17 for a vape-only user', () => {
    const list = liesFor(17, { products: ['vapes'] });
    expect(list).not.toContain(8);
    expect(list).toEqual(expect.arrayContaining([16, 17]));
  });
  it('keeps lie 8 for a dual user and shows the vaper lies', () => {
    const list = liesFor(17, { products: ['cigarettes', 'vapes'] });
    expect(list).toEqual(expect.arrayContaining([8, 16, 17]));
  });
  it('puts lie 11 first for shisha or midwakh users', () => {
    expect(liesFor(17, { products: ['shisha'] })[0]).toBe(11);
    expect(liesFor(17, { products: ['midwakh', 'cigarettes'] })[0]).toBe(11);
  });
  it('hides lies 2 and 15 in Tools for 7 days after a slip, never in the lesson', () => {
    const now = 100 * DAY;
    const tools = liesFor(17, { products: ['cigarettes'], tools: true, lastSlipAt: now - 2 * DAY, now });
    expect(tools).not.toContain(2);
    expect(tools).not.toContain(15);
    expect(liesFor(17, { products: ['cigarettes'], tools: true, lastSlipAt: now - 8 * DAY, now })).toContain(2);
    expect(liesFor(17, { products: ['cigarettes'], lastSlipAt: now - 2 * DAY, now })).toContain(2);
  });
  it('works with a shorter table', () => {
    expect(liesFor(10, { products: ['vapes'] })).toEqual([1, 2, 3, 4, 5, 6, 7, 9, 10]);
  });
});
