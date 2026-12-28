import { dateFormatter, formatDay, westernDigits } from '../base';
import { weekdaysFrom, type Weekday } from './day';

/** Keeps AM and PM on the line of their number. */
const formatAt = (time: string, locale: string, options: Intl.DateTimeFormatOptions): string =>
  dateFormatter(locale, { ...options, timeZone: 'UTC' })
    .format(new Date(`2024-01-01T${time}:00Z`))
    .replace(/\s/g, '\u00a0');

const formatTime = (time: string, locale: string): string =>
  formatAt(time, locale, { timeStyle: 'short' });

/** Leaves the minutes out of whole hours, as in 9 AM. */
const formatShortTime = (time: string, locale: string): string =>
  time.endsWith(':00') ? formatAt(time, locale, { hour: 'numeric' }) : formatTime(time, locale);

/** A date for each weekday, to get their names from. */
const SAMPLE_DAYS: Readonly<Record<Weekday, string>> = {
  mon: '2024-01-01',
  tue: '2024-01-02',
  wed: '2024-01-03',
  thu: '2024-01-04',
  fri: '2024-01-05',
  sat: '2024-01-06',
  sun: '2024-01-07',
};

type NameLength = 'long' | 'short' | 'narrow';

const weekdayName = (weekday: Weekday, locale: string, length: NameLength = 'long'): string =>
  formatDay(SAMPLE_DAYS[weekday], locale, { weekday: length });

const LONGEST_IN_COLUMN: number = 4;

/**
 * Fits above a seventh of the screen. Languages without short names get letters, for all seven
 * days even when some of the names would fit.
 */
const columnName = (weekday: Weekday, locale: string): string => {
  const fits = weekdaysFrom('mon').every(
    (day) => weekdayName(day, locale, 'short').length <= LONGEST_IN_COLUMN,
  );
  return weekdayName(weekday, locale, fits ? 'short' : 'narrow');
};

type DatePart = 'day' | 'month' | 'year';

/** The order in which a language writes a date in digits. */
const datePartOrder = (locale: string): readonly DatePart[] => {
  const digits = { day: '22', month: '11', year: '2033' } as const;
  const written = westernDigits(
    formatDay(`${digits.year}-${digits.month}-${digits.day}`, locale, {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }),
  );
  const parts: readonly DatePart[] = ['day', 'month', 'year'];
  return [...parts].sort((a, b) => written.indexOf(digits[a]) - written.indexOf(digits[b]));
};

export { columnName, datePartOrder, formatShortTime, formatTime, weekdayName, type DatePart };
