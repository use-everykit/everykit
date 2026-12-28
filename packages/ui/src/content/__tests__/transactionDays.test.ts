import { transactionDays, type Transaction } from '../transactionDays';
import { dayBefore } from '../useDayName';

const paid = (id: string, day: string, amount: number): Transaction => ({
  id,
  day,
  amount,
  title: id,
  detail: 'Card',
  icon: 'bread',
});

describe('transactionDays', () => {
  it('adds up each day and starts with the newest', () => {
    const days = transactionDays([
      paid('power', '2027-01-07', -42),
      paid('bakery', '2027-01-08', -3.4),
      paid('pay', '2027-01-07', 1904),
    ]);
    expect(days.map(({ day, total }) => [day, total])).toEqual([
      ['2027-01-08', -3.4],
      ['2027-01-07', 1862],
    ]);
    expect(days[1]?.items.map(({ id }) => id)).toEqual(['power', 'pay']);
  });
});

describe('dayBefore', () => {
  it('crosses months and leap days', () => {
    expect(dayBefore('2027-01-01')).toBe('2026-12-31');
    expect(dayBefore('2028-03-01')).toBe('2028-02-29');
  });
});
