import { useLocale } from '../theme';
import { numberFormatter } from './formatters';

/** Writes a count, a score or a page number with the digits of the locale. */
const useNumber = (options?: Intl.NumberFormatOptions): ((value: number) => string) =>
  numberFormatter(useLocale(), options).format;

export { useNumber };
