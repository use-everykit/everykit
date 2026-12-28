import { dateFormatter } from './formatters';

type Options = Intl.DateTimeFormatOptions;

/** `day` is an ISO day such as 2027-02-14, which has no time zone and must not get one. */
const formatDay = (
  day: string,
  locale: string,
  options: Options = { day: 'numeric', month: 'long' },
): string =>
  dateFormatter(locale, { timeZone: 'UTC', ...options }).format(new Date(`${day}T00:00:00Z`));

export { formatDay };
