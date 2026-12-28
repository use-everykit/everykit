import { numberFormatter } from './formatters';
import { isolate, useLocale } from '../theme';

interface MoneyOptions {
  /** Writes a plus in front of money that comes in. */
  readonly signed?: boolean;
  /** Leaves out the cents when there are none, as in a price. */
  readonly short?: boolean;
}

type FormatMoney = (amount: number, options?: MoneyOptions) => string;

/** Puts another sign where the language has its minus, which is not always in front. */
const withSign = (negative: string, sign: string): string => negative.replace(/[-−]/, sign);

const formatMoney = (
  amount: number,
  currency: string,
  locale: string,
  { signed = false, short = false }: MoneyOptions = {},
): string => {
  const { format } = numberFormatter(locale, {
    style: 'currency',
    currency,
    ...(short &&
      Number.isInteger(amount) && { minimumFractionDigits: 0, maximumFractionDigits: 0 }),
  });
  const size = Math.abs(amount);
  if (amount < 0) return isolate(withSign(format(-size), '−'));
  return signed && amount > 0 ? isolate(withSign(format(-size), '+')) : format(size);
};

/** `currency` is a code such as EUR. */
const useMoney = (currency: string): FormatMoney => {
  const locale = useLocale();
  return (amount, options) => formatMoney(amount, currency, locale, options);
};

export { formatMoney, useMoney, withSign, type FormatMoney, type MoneyOptions };
