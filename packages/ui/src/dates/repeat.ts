import { addDays, addMonths, startOfWeek, weekdayOf, weekdaysFrom, type Weekday } from './day';

type RepeatUnit = 'day' | 'week' | 'month';

interface Repeat {
  readonly every: number;
  readonly unit: RepeatUnit;
  /** Counts only for weeks. */
  readonly on: readonly Weekday[];
}

/** The next days that a rule falls on, counted from `today` and without it. */
const nextDays = (
  { every, unit, on }: Repeat,
  today: string,
  weekStart: Weekday,
  count: number,
): readonly string[] => {
  const turns = Array.from({ length: count + 1 }, (_, turn) => turn * every);
  if (unit === 'day') return turns.slice(1).map((days) => addDays(today, days));
  if (unit === 'month') return turns.slice(1).map((months) => addMonths(today, months));

  const week = startOfWeek(today, weekStart);
  const order = weekdaysFrom(weekStart);
  return turns
    .flatMap((weeks) => order.map((_, index) => addDays(week, weeks * 7 + index)))
    .filter((day) => day > today && on.includes(weekdayOf(day)))
    .slice(0, count);
};

export { nextDays, type Repeat, type RepeatUnit };
