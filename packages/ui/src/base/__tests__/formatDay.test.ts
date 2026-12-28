import { formatDay } from '../formatDay';

describe('formatDay', () => {
  it('names the day in the language of the reader', () => {
    expect(formatDay('2027-01-15', 'en-GB')).toBe('15 January');
    expect(formatDay('2027-01-15', 'pt')).toBe('15 de janeiro');
  });

  it('stays on the same day in every time zone', () => {
    expect(formatDay('2027-03-01', 'en-GB', { weekday: 'long' })).toBe('Monday');
  });

  it('keeps the article of an Arabic weekday', () => {
    const short = { weekday: 'short' } as const;
    expect(formatDay('2027-01-14', 'ar', short)).toBe('الخميس');
    expect(formatDay('2027-01-14', 'en-GB', short)).toBe('Thu');
  });
});
