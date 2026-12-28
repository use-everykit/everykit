import { numberFormatter } from './formatters';
import { formatMoney } from './money';

interface MoneyParts {
  readonly symbol: string;
  readonly isSymbolFirst: boolean;
  /** Digits after the separator: two for euros, none for yen. */
  readonly places: number;
  readonly separator: string;
}

const NOT_IN_SYMBOL: RegExp = /[\p{Nd}\p{Cf}\s]/gu;
const DIGIT: RegExp = /\p{Nd}/u;

const decimalSeparator = (locale: string): string =>
  numberFormatter(locale, { minimumFractionDigits: 1 })
    .format(1.5)
    .replace(/[\p{Nd}\p{Cf}]/gu, '');

// Hermes has no formatToParts on iOS, so the parts are read from a formatted zero.
const moneyParts = (currency: string, locale: string): MoneyParts => {
  const zero = formatMoney(0, currency, locale, { short: true });
  const symbol = zero.replace(NOT_IN_SYMBOL, '');
  return {
    symbol,
    isSymbolFirst: zero.indexOf(symbol) < zero.search(DIGIT),
    places:
      numberFormatter(locale, { style: 'currency', currency }).resolvedOptions()
        .maximumFractionDigits ?? 2,
    separator: decimalSeparator(locale),
  };
};

export { decimalSeparator, moneyParts, type MoneyParts };
