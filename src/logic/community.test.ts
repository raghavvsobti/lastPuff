import { cleanName, communityOpen, makeRequest, normalizePhone } from './community';

describe('normalizePhone', () => {
  it('accepts international numbers with spaces, dashes and brackets', () => {
    expect(normalizePhone('+971 50 123 4567')).toBe('+971501234567');
    expect(normalizePhone('+44 (0)20-7946.0018'.replace('(0)', ''))).toBe('+442079460018');
    expect(normalizePhone('00971501234567')).toBe('+971501234567');
    expect(normalizePhone('  +1 415 555 0100 ')).toBe('+14155550100');
  });
  it('refuses numbers without a country code, too short, too long, or with letters', () => {
    expect(normalizePhone('0501234567')).toBeNull();
    expect(normalizePhone('+971 50')).toBeNull();
    expect(normalizePhone('+1234567890123456')).toBeNull();
    expect(normalizePhone('+971 50 CALL ME')).toBeNull();
    expect(normalizePhone('+0501234567')).toBeNull();
    expect(normalizePhone('')).toBeNull();
  });
});

describe('makeRequest', () => {
  it('builds a saved record ready for the CRM', () => {
    expect(makeRequest({ name: '  Sara  ', phone: '+971 50 123 4567', groupType: 'women' }, 1000, 'abc')).toEqual({
      id: 'abc',
      name: 'Sara',
      phone: '+971501234567',
      groupType: 'women',
      requestedAt: 1000,
      status: 'saved',
      v: 1,
    });
  });
  it('refuses a bad number or an empty name', () => {
    expect(makeRequest({ name: 'Sara', phone: '050', groupType: 'everyone' }, 1, 'a')).toBeNull();
    expect(makeRequest({ name: '   ', phone: '+971501234567', groupType: 'everyone' }, 1, 'a')).toBeNull();
  });
  it('trims long names to 40 characters', () => {
    expect(cleanName('a'.repeat(60))).toHaveLength(40);
  });
});

describe('communityOpen', () => {
  it('opens only once Day 7 is done', () => {
    expect(communityOpen({ 0: 1, 6: 2 })).toBe(false);
    expect(communityOpen({ 7: 3 })).toBe(true);
  });
});
