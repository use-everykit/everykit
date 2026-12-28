import { isolate } from '../theme';
import { numberFormatter } from './formatters';
import { withZero } from './numerals';

/** What `isolate` and `verbatim` have marked, or a number. */
const MARKED_OR_NUMBER: RegExp = /[\u2066-\u2068][^\u2069]*\u2069|\d+(?:[.,]\d+)*%?/g;
const GROUPED_OR_DECIMAL: RegExp = /^(?:\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+\.\d+)%?$/;

const zeroOf = (locale: string): string => numberFormatter(locale).format(0);

const isArabic = (zero: string): boolean => zero === '٠' || zero === '۰';

const writeNumber = (number: string, zero: string): string => {
  if (!isArabic(zero)) return withZero(number, zero);
  const marked = GROUPED_OR_DECIMAL.test(number)
    ? number.replace(/,/g, '٬').replace('.', '٫')
    : number;
  return withZero(marked.replace('%', '٪'), zero);
};

const writeDigits = (text: string, zero: string): string =>
  text.replace(MARKED_OR_NUMBER, (part) => (/^\d/.test(part) ? writeNumber(part, zero) : part));

/** Writes the numbers in a text with the digits of the locale, except inside `verbatim`. */
const localizeDigits = (text: string, locale: string): string => {
  const zero = zeroOf(locale);
  return zero === '0' ? text : writeDigits(text, zero);
};

/** Names and formatted amounts come in finished, and their digits stay as they are. */
const keepDigits = (value: unknown): unknown => {
  if (typeof value === 'string') return /\d/.test(value) ? isolate(value) : value;
  return Array.isArray(value) ? value.map(keepDigits) : value;
};

const localizeValue = (value: unknown, zero: string): unknown => {
  if (typeof value === 'string') return writeDigits(value, zero);
  if (typeof value === 'function') {
    return (...args: readonly unknown[]): unknown =>
      localizeValue(Reflect.apply(value, undefined, args.map(keepDigits)), zero);
  }
  if (Array.isArray(value)) return value.map((item) => localizeValue(item, zero));
  if (typeof value !== 'object' || value === null) return value;
  return Object.fromEntries(
    Object.entries(value).map(([key, text]) => [key, localizeValue(text, zero)]),
  );
};

/** Does the same for a whole object or list of texts and of functions that return texts. */
const localizeTexts = <Texts extends NonNullable<unknown>>(texts: Texts, locale: string): Texts => {
  const zero = zeroOf(locale);
  if (zero === '0') return texts;
  return Object.assign(Array.isArray(texts) ? [] : {}, texts, localizeValue(texts, zero));
};

export { localizeDigits, localizeTexts };
