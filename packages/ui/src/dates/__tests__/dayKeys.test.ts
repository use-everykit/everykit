import { dayAfterKey } from '../useDayKeys';

describe('dayAfterKey', () => {
  it('goes by days and weeks', () => {
    expect(dayAfterKey('ArrowRight', '2027-01-31', 'mon', false)).toBe('2027-02-01');
    expect(dayAfterKey('ArrowUp', '2027-01-03', 'mon', false)).toBe('2026-12-27');
  });

  it('goes the other way in a language that reads from the right', () => {
    expect(dayAfterKey('ArrowRight', '2027-01-15', 'mon', true)).toBe('2027-01-14');
    expect(dayAfterKey('ArrowDown', '2027-01-15', 'mon', true)).toBe('2027-01-22');
  });

  it('knows on which day a week starts', () => {
    expect(dayAfterKey('Home', '2027-01-15', 'mon', false)).toBe('2027-01-11');
    expect(dayAfterKey('Home', '2027-01-15', 'sun', false)).toBe('2027-01-10');
    expect(dayAfterKey('End', '2027-01-15', 'sun', false)).toBe('2027-01-16');
  });

  it('stays in the month when the next one is shorter', () => {
    expect(dayAfterKey('PageDown', '2027-01-31', 'mon', false)).toBe('2027-02-28');
  });

  it('leaves other keys alone', () => {
    expect(dayAfterKey('Tab', '2027-01-15', 'mon', false)).toBeUndefined();
  });
});
