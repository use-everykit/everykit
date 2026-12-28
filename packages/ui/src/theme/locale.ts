import { createContext, useContext } from 'react';

/** Digits like 123 or like ١٢٣. */
type Numerals = 'latn' | 'arab';

/** January is كانون الثاني in the Levant, يناير around the Gulf and in Egypt, جانفي in the Maghreb. */
type MonthNames = 'levant' | 'gulf' | 'maghreb';

const NUMERALS: RegExp = /-nu-(\w+)/i;
const CALENDAR: RegExp = /-ca-/i;
/** A script such as the one in `ar-Arab-EG` may come before the country. */
const ARABIC: RegExp = /^ar(?:-arab)?(?:-([a-z]{2}))?(?=$|-)/i;

/** Falls back to the first country when the country of the locale uses other names. */
const MONTH_COUNTRIES: Readonly<Record<Exclude<MonthNames, 'gulf'>, readonly string[]>> = {
  levant: ['SY', 'LB', 'JO', 'PS', 'IQ'],
  maghreb: ['DZ', 'TN'],
};
/** Morocco and Mauritania write some months in a way of their own. */
const NOT_GULF: readonly string[] = [
  ...MONTH_COUNTRIES.levant,
  ...MONTH_COUNTRIES.maghreb,
  'MA',
  'MR',
];

const numeralsOf = (locale: string): Numerals | undefined => {
  const name = NUMERALS.exec(locale)?.[1]?.toLowerCase();
  return name === 'latn' || name === 'arab' ? name : undefined;
};

const usualNumerals = (locale: string): Numerals =>
  new Intl.NumberFormat(locale).format(0) === '0' ? 'latn' : 'arab';

const withKeyword = (locale: string, keyword: string): string =>
  `${locale}${/-u-/i.test(locale) ? '' : '-u'}-${keyword}`;

const withNumerals = (locale: string, numerals: Numerals): string =>
  withKeyword(locale.replace(NUMERALS, '').replace(/-u$/i, ''), `nu-${numerals}`);

/** Hermes on iOS reads the calendar only here, and has another one for Saudi Arabia and Iran. */
const inGregorian = (locale: string): string =>
  CALENDAR.test(locale) ? locale : withKeyword(locale, 'ca-gregory');

const withMonthNames = (locale: string, monthNames: MonthNames): string => {
  const country = ARABIC.exec(locale)?.[1]?.toUpperCase();
  if (monthNames === 'gulf') {
    const isGulf = country === undefined || !NOT_GULF.includes(country);
    return isGulf ? locale : locale.replace(ARABIC, 'ar-AE');
  }
  const countries = MONTH_COUNTRIES[monthNames];
  return country !== undefined && countries.includes(country)
    ? locale
    : locale.replace(ARABIC, `ar-${countries[0]}`);
};

interface LocaleOptions {
  readonly numerals?: Numerals | undefined;
  readonly monthNames?: MonthNames | undefined;
}

/** Puts the choices into the tag, so that everything that formats with the locale follows them. */
const localeWith = (locale: string, { numerals, monthNames }: LocaleOptions): string => {
  const isArabic = ARABIC.test(locale);
  const named = isArabic && monthNames !== undefined ? withMonthNames(locale, monthNames) : locale;
  // Another country can have other digits, which nobody asked for.
  const digits =
    numerals ?? (named === locale ? undefined : (numeralsOf(locale) ?? usualNumerals(locale)));
  return digits === undefined ? named : withNumerals(named, digits);
};

/** A language tag such as `en-GB` or `ar`, for dates, numbers and money. */
const LocaleContext = createContext<string>('en');

const useLocale = (): string => useContext(LocaleContext);

export {
  inGregorian,
  LocaleContext,
  localeWith,
  numeralsOf,
  useLocale,
  type MonthNames,
  type Numerals,
};
