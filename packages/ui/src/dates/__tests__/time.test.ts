import { type Weekday } from '../day';
import { openStatus, type WeekHours } from '../hours';
import { inLanes } from '../lanes';
import { nextDays } from '../repeat';
import { minutesUntil, toTime } from '../time';

describe('times', () => {
  it('wrap around midnight', () => {
    expect(toTime(-1)).toBe('23:59');
    expect(toTime(24 * 60 + 5)).toBe('00:05');
    expect(minutesUntil('22:00', '07:30')).toBe(9.5 * 60);
  });
});

describe('openStatus', () => {
  const closed: WeekHours = { mon: [], tue: [], wed: [], thu: [], fri: [], sat: [], sun: [] };
  const lunch = [
    { from: '09:00', until: '13:00' },
    { from: '15:00', until: '19:00' },
  ];
  const shop: WeekHours = { ...closed, tue: lunch, fri: [{ from: '20:00', until: '02:00' }] };

  it('sees the break in the middle of the day', () => {
    expect(openStatus(shop, 'tue', '12:59')).toEqual({ isOpen: true, until: '13:00' });
    expect(openStatus(shop, 'tue', '13:00')).toEqual({
      isOpen: false,
      next: { weekday: 'tue', time: '15:00' },
    });
  });

  it('is still open after midnight', () => {
    expect(openStatus(shop, 'sat', '01:30')).toEqual({ isOpen: true, until: '02:00' });
    expect(openStatus(shop, 'sat', '02:00')).toEqual({
      isOpen: false,
      next: { weekday: 'tue', time: '09:00' },
    });
  });

  it('looks into next week', () => {
    const market: WeekHours = { ...closed, sat: [{ from: '08:00', until: '13:00' }] };
    const next = { isOpen: false, next: { weekday: 'sat', time: '08:00' } };
    expect(openStatus(market, 'sat', '14:00')).toEqual(next);
    expect(openStatus(market, 'sun', '10:00')).toEqual(next);
  });

  it('never closes or never opens', () => {
    const always = [{ from: '00:00', until: '00:00' }];
    const days: readonly Weekday[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
    const station = days.reduce<WeekHours>((hours, day) => ({ ...hours, [day]: always }), closed);
    expect(openStatus(station, 'wed', '03:00')).toEqual({ isOpen: true });
    expect(openStatus(closed, 'wed', '03:00')).toEqual({ isOpen: false });
  });
});

describe('inLanes', () => {
  it('shares the width only among events that overlap', () => {
    const placed = inLanes([
      { id: 'lunch', from: '12:45', until: '13:45' },
      { id: 'call', from: '10:00', until: '11:15' },
      { id: 'physio', from: '10:30', until: '12:00' },
      { id: 'form', from: '11:15', until: '11:45' },
      { id: 'round', from: '09:00', until: '10:00' },
    ]);
    expect(placed.map(({ event, lane, lanes }) => [event.id, lane, lanes])).toEqual([
      ['round', 0, 1],
      ['call', 0, 2],
      ['physio', 1, 2],
      ['form', 0, 2],
      ['lunch', 0, 1],
    ]);
  });
});

describe('nextDays', () => {
  it('skips the weeks in between', () => {
    const rule = { every: 2, unit: 'week', on: ['thu', 'tue'] } as const;
    expect(nextDays(rule, '2027-01-05', 'mon', 3)).toEqual([
      '2027-01-07',
      '2027-01-19',
      '2027-01-21',
    ]);
  });

  it('finds enough days when this week is already over', () => {
    const rule = { every: 1, unit: 'week', on: ['mon'] } as const;
    expect(nextDays(rule, '2027-01-10', 'mon', 3)).toEqual([
      '2027-01-11',
      '2027-01-18',
      '2027-01-25',
    ]);
  });

  it('returns to the end of the month', () => {
    const rule = { every: 1, unit: 'month', on: [] } as const;
    expect(nextDays(rule, '2027-01-31', 'mon', 3)).toEqual([
      '2027-02-28',
      '2027-03-31',
      '2027-04-30',
    ]);
  });
});
