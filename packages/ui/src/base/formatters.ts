import { inGregorian, numeralsOf, type Numerals } from '../theme';
import { toNumerals } from './numerals';

type MakeFormatter<Options, Formatter> = (
  locale: string,
  options: Options | undefined,
) => Formatter;

type DateFormatter = Pick<Intl.DateTimeFormat, 'format'>;
type NumberFormatter = Pick<Intl.NumberFormat, 'format' | 'resolvedOptions'>;

/** Making a formatter is slow enough to notice when every day of a month makes its own. */
const keepFormatters = <Options, Formatter>(
  make: MakeFormatter<Options, Formatter>,
): ((locale: string, options?: Options) => Formatter) => {
  const made = new Map<string, Formatter>();
  return (locale, options) => {
    const key = options === undefined ? locale : `${locale} ${JSON.stringify(options)}`;
    const known = made.get(key);
    if (known !== undefined) return known;
    const formatter = make(locale, options);
    made.set(key, formatter);
    return formatter;
  };
};

// Hermes on iOS passes over the digits that a locale such as ar-SY-u-nu-latn asks for.
const inNumerals = (text: string, numerals: Numerals | undefined): string =>
  numerals === undefined ? text : toNumerals(text, numerals);

/** Apple leaves the article out of short Arabic weekdays, which are not shorter for it. */
const withFullWeekday = (
  locale: string,
  options: Intl.DateTimeFormatOptions | undefined,
): Intl.DateTimeFormatOptions | undefined =>
  options?.weekday === 'short' && locale.startsWith('ar')
    ? { ...options, weekday: 'long' }
    : options;

const dateFormatter = keepFormatters<Intl.DateTimeFormatOptions, DateFormatter>(
  (locale, options) => {
    const formatter = new Intl.DateTimeFormat(
      inGregorian(locale),
      withFullWeekday(locale, options),
    );
    const numerals = numeralsOf(locale);
    return { format: (date): string => inNumerals(formatter.format(date), numerals) };
  },
);

const decimalMark = (locale: string): string =>
  new Intl.NumberFormat(locale, { minimumFractionDigits: 1 }).format(1.5).replace(/\p{Nd}/gu, '');

const FROM_THE_RIGHT: RegExp = /^(ar|ckb|fa|he|ps|sd|ug|ur|yi)\b/i;
const ARABIC_MARK: RegExp = /\u061c/g;

/**
 * Arabic digits come with marks that make a browser read the whole sentence from the right. In a
 * language such as English that would turn "74% of 12,000" around.
 */
const inSentence = (text: string, locale: string): string =>
  FROM_THE_RIGHT.test(locale) ? text : text.replace(ARABIC_MARK, '');

const numberFormatter = keepFormatters<Intl.NumberFormatOptions, NumberFormatter>(
  (locale, options) => {
    const formatter = new Intl.NumberFormat(locale, options);
    const numerals = numeralsOf(locale);
    const mark = numerals === undefined ? '' : decimalMark(locale);
    return {
      format: (amount): string =>
        numerals === undefined
          ? formatter.format(amount)
          : inSentence(toNumerals(formatter.format(amount), numerals, mark), locale),
      resolvedOptions: (): Intl.ResolvedNumberFormatOptions => formatter.resolvedOptions(),
    };
  },
);

const collator = keepFormatters<Intl.CollatorOptions, Intl.Collator>(
  (locale, options) => new Intl.Collator(locale, options),
);

export { collator, dateFormatter, numberFormatter };
