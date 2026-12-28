import { localizeDigits, westernDigits } from '../base';
import { formatShortTime, formatTime, HOUR, toMinutes } from '../dates';

const HALF_DAY: number = 12;

const countsToTwelve = (locale: string): boolean =>
  !westernDigits(formatTime('13:00', locale)).includes('13');

/** The hour as the clock of the locale shows it: 7 in the evening is 19 or 7. */
const hourText = (hour: number, locale: string): string => {
  const shown = countsToTwelve(locale) ? hour % HALF_DAY || HALF_DAY : hour;
  return localizeDigits(String(shown), locale);
};

const minuteText = (minute: number, locale: string): string =>
  localizeDigits(String(minute).padStart(2, '0'), locale);

/** AM or PM in the words of the locale, and nothing where the day has 24 hours. */
const dayHalf = (time: string, locale: string): string =>
  countsToTwelve(locale) ? formatShortTime(time, locale).replace(/[\p{Nd}\p{Cf}\s:.]/gu, '') : '';

/** Only the digits, such as 7:30, or 07:30 where the day has 24 hours. */
const clockDigits = (time: string, locale: string): string => {
  if (!countsToTwelve(locale)) return formatTime(time, locale);
  const minutes = toMinutes(time);
  return `${hourText(Math.floor(minutes / HOUR), locale)}:${minuteText(minutes % HOUR, locale)}`;
};

export { clockDigits, dayHalf, hourText, minuteText };
