/** In the order that Date counts them. */
const WEEKDAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'] as const;

type Weekday = (typeof WEEKDAYS)[number];

/** Both days belong to the range. */
interface DateRange {
  readonly from: string;
  /** Missing while only the first day has been picked. */
  readonly until?: string | undefined;
}

const DAY_LENGTH: number = 86_400_000;
const DAYS_IN_WEEK: number = 7;

const twoDigits = (value: number): string => String(value).padStart(2, '0');

const makeDay = (year: number, month: number, date: number): string =>
  `${String(year).padStart(4, '0')}-${twoDigits(month)}-${twoDigits(date)}`;

/** Midnight in UTC. Days are only ever counted there, as every day has 24 hours in it. */
const toDate = (day: string): Date => new Date(`${day}T00:00:00Z`);

const fromDate = (date: Date): string => date.toISOString().slice(0, 10);

/** The day it is in the time zone of the device. */
const localDay = (date: Date): string =>
  makeDay(date.getFullYear(), date.getMonth() + 1, date.getDate());

const isDay = (text: string): boolean => {
  const date = toDate(text);
  return !Number.isNaN(date.getTime()) && fromDate(date) === text;
};

const addDays = (day: string, count: number): string =>
  fromDate(new Date(toDate(day).getTime() + count * DAY_LENGTH));

const daysBetween = (from: string, until: string): number =>
  Math.round((toDate(until).getTime() - toDate(from).getTime()) / DAY_LENGTH);

const daysInMonth = (year: number, month: number): number =>
  new Date(Date.UTC(year, month, 0)).getUTCDate();

/** Stays in the shorter month: a month after 31 January is the last of February. */
const addMonths = (day: string, count: number): string => {
  const date = toDate(day);
  const months = date.getUTCFullYear() * 12 + date.getUTCMonth() + count;
  const year = Math.floor(months / 12);
  const month = months - year * 12 + 1;
  return makeDay(year, month, Math.min(date.getUTCDate(), daysInMonth(year, month)));
};

/** Such as `2027-02`. */
const monthOf = (day: string): string => day.slice(0, 7);

const dayOfMonth = (day: string): number => Number(day.slice(8));

const weekdayOf = (day: string): Weekday => WEEKDAYS[toDate(day).getUTCDay()] ?? 'sun';

/** The seven days of a week in reading order. */
const weekdaysFrom = (weekStart: Weekday): readonly Weekday[] => {
  const first = WEEKDAYS.indexOf(weekStart);
  return [...WEEKDAYS.slice(first), ...WEEKDAYS.slice(0, first)];
};

const startOfWeek = (day: string, weekStart: Weekday): string =>
  addDays(day, -weekdaysFrom(weekStart).indexOf(weekdayOf(day)));

const daysFrom = (day: string, count: number): readonly string[] =>
  Array.from({ length: count }, (_, index) => addDays(day, index));

/** The weeks of a month, with gaps for the days that belong to its neighbors. */
const monthGrid = (month: string, weekStart: Weekday): readonly (readonly (string | null)[])[] => {
  const weeks: (string | null)[][] = [];
  const next = addMonths(`${month}-01`, 1);
  for (
    let week = startOfWeek(`${month}-01`, weekStart);
    week < next;
    week = addDays(week, DAYS_IN_WEEK)
  ) {
    weeks.push(daysFrom(week, DAYS_IN_WEEK).map((day) => (monthOf(day) === month ? day : null)));
  }
  return weeks;
};

/** Whole years, so somebody born on 29 February turns one on 1 March. */
const yearsBetween = (from: string, until: string): number => {
  const years = Number(until.slice(0, 4)) - Number(from.slice(0, 4));
  return until.slice(5) < from.slice(5) ? years - 1 : years;
};

/** The range after a press on `day`: the first press opens it and the second one closes it. */
const extendRange = (range: DateRange | undefined, day: string): DateRange =>
  range === undefined || range.until !== undefined || day < range.from
    ? { from: day }
    : { from: range.from, until: day };

type RangeEnd = keyof DateRange;

/** Moves one end of a stay. A new first day after the last one takes the whole stay along. */
const moveEnd = (range: DateRange | undefined, end: RangeEnd, day: string): DateRange => {
  if (range === undefined) return { from: day };
  if (end === 'until') return { from: range.from, until: day };
  if (range.until === undefined || day < range.until) return { ...range, from: day };
  return { from: day, until: addDays(day, daysBetween(range.from, range.until)) };
};

export {
  addDays,
  addMonths,
  dayOfMonth,
  DAYS_IN_WEEK,
  daysBetween,
  daysFrom,
  extendRange,
  isDay,
  localDay,
  makeDay,
  monthGrid,
  monthOf,
  moveEnd,
  startOfWeek,
  twoDigits,
  weekdayOf,
  weekdaysFrom,
  yearsBetween,
  type DateRange,
  type RangeEnd,
  type Weekday,
};
