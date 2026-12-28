import {
  addDays,
  addMonths,
  daysBetween,
  extendRange,
  isDay,
  localDay,
  monthGrid,
  moveEnd,
  startOfWeek,
  weekdayOf,
  yearsBetween,
} from '../day';

describe('days', () => {
  it('counts across the nights when clocks change', () => {
    expect(addDays('2027-03-27', 2)).toBe('2027-03-29');
    expect(addDays('2027-11-08', -2)).toBe('2027-11-06');
    expect(daysBetween('2027-01-01', '2028-01-01')).toBe(365);
    expect(daysBetween('2028-01-01', '2029-01-01')).toBe(366);
  });

  it('reads the day from the clock of the device, not from UTC', () => {
    expect(localDay(new Date(2027, 2, 28, 0, 5))).toBe('2027-03-28');
    expect(localDay(new Date(2027, 2, 28, 23, 55))).toBe('2027-03-28');
  });

  it('stays in the shorter month', () => {
    expect(addMonths('2027-01-31', 1)).toBe('2027-02-28');
    expect(addMonths('2028-01-31', 1)).toBe('2028-02-29');
    expect(addMonths('2027-01-15', -1)).toBe('2026-12-15');
    expect(addMonths('2027-11-30', 14)).toBe('2029-01-30');
  });

  it('knows which days exist', () => {
    expect(isDay('2028-02-29')).toBe(true);
    expect(isDay('2027-02-29')).toBe(false);
    expect(isDay('2027-04-31')).toBe(false);
    expect(isDay('2027-13-01')).toBe(false);
    expect(isDay('0000-00-00')).toBe(false);
  });

  it('finds the start of the week', () => {
    expect(weekdayOf('2027-01-17')).toBe('sun');
    expect(startOfWeek('2027-01-17', 'mon')).toBe('2027-01-11');
    expect(startOfWeek('2027-01-17', 'sun')).toBe('2027-01-17');
    expect(startOfWeek('2027-01-17', 'sat')).toBe('2027-01-16');
  });

  it('counts whole years', () => {
    expect(yearsBetween('1992-02-29', '2027-02-28')).toBe(34);
    expect(yearsBetween('1992-02-29', '2027-03-01')).toBe(35);
    expect(yearsBetween('2009-01-14', '2027-01-14')).toBe(18);
    expect(yearsBetween('2028-01-01', '2027-01-01')).toBe(-1);
  });
});

describe('monthGrid', () => {
  it('leaves gaps before the first and after the last day', () => {
    const weeks = monthGrid('2027-01', 'mon');
    expect(weeks).toHaveLength(5);
    expect(weeks[0]).toEqual([null, null, null, null, '2027-01-01', '2027-01-02', '2027-01-03']);
    expect(weeks[4]?.[6]).toBe('2027-01-31');
  });

  it('has as many weeks as the month touches', () => {
    expect(monthGrid('2027-02', 'mon')).toHaveLength(4);
    expect(monthGrid('2027-02', 'sun')).toHaveLength(5);
    expect(monthGrid('2027-05', 'mon')).toHaveLength(6);
  });
});

describe('extendRange', () => {
  it('opens, closes, and starts over', () => {
    const open = extendRange(undefined, '2027-01-14');
    expect(open).toEqual({ from: '2027-01-14' });
    const closed = extendRange(open, '2027-01-18');
    expect(closed).toEqual({ from: '2027-01-14', until: '2027-01-18' });
    expect(extendRange(closed, '2027-01-16')).toEqual({ from: '2027-01-16' });
    expect(extendRange(open, '2027-01-10')).toEqual({ from: '2027-01-10' });
  });
});

describe('moveEnd', () => {
  const stay = { from: '2027-01-14', until: '2027-01-18' };

  it('keeps the other end', () => {
    expect(moveEnd(stay, 'from', '2027-01-16')).toEqual({ ...stay, from: '2027-01-16' });
    expect(moveEnd(stay, 'until', '2027-01-20')).toEqual({ ...stay, until: '2027-01-20' });
  });

  it('keeps the length when the start passes the end', () => {
    expect(moveEnd(stay, 'from', '2027-01-30')).toEqual({
      from: '2027-01-30',
      until: '2027-02-03',
    });
    expect(moveEnd(stay, 'from', '2027-01-18')).toEqual({
      from: '2027-01-18',
      until: '2027-01-22',
    });
  });
});
