import { localizeDigits, numberFormatter, westernDigits } from '../base';

const onlyDigits = (text: string): string => westernDigits(text).replace(/\D/g, '');

/** Splits digits into groups of the given sizes, as printed on a card. */
const inGroups = (digits: string, sizes: readonly number[]): string => {
  let start = 0;
  return sizes
    .map((size) => {
      const group = digits.slice(start, start + size);
      start += size;
      return group;
    })
    .filter((group) => group !== '')
    .join(' ');
};

/**
 * Turns what people type or paste into digits with at most one dot. `separator` is what the
 * language of the app writes before the decimals. The other sign works too, unless it can only
 * split off thousands, as in 1,234 or 1.234.567.
 */
const cleanAmount = (typed: string, places: number, separator: string): string => {
  const decimalMark = separator.replace('٫', '.');
  const text = westernDigits(typed)
    .replace(/٫/g, '.')
    .replace(/[^\d.,]/g, '');
  const at = Math.max(text.lastIndexOf('.'), text.lastIndexOf(','));
  const sign = text.charAt(at);
  const isRepeated = text.indexOf(sign) !== at;
  const isBeforeThousands =
    sign !== decimalMark && /^\d{1,3}$/.test(text.slice(0, at)) && text.length - at === 4;
  const hasDecimals = at >= 0 && !isRepeated && !isBeforeThousands;

  const whole = onlyDigits(hasDecimals ? text.slice(0, at) : text).replace(/^0+(?=\d)/, '');
  if (!hasDecimals || places === 0) return whole;
  return `${whole === '' ? '0' : whole}.${onlyDigits(text.slice(at)).slice(0, places)}`;
};

const toNumber = (amount: string): number | undefined =>
  amount === '' ? undefined : Number(amount);

/** Without the zeros at the end that `toFixed` leaves. */
const roundedText = (value: number, places: number): string =>
  String(Number(value.toFixed(places)));

/** An amount in a field, as people type it in their language: without marks for the thousands. */
const typedAmount = (amount: string, locale: string, separator: string): string =>
  localizeDigits(amount.replace('.', separator), locale);

/** Groups the thousands and keeps the decimals as they were typed, even a lone separator. */
const showAmount = (amount: string, locale: string, separator: string): string => {
  const [whole = '', decimals] = amount.split('.');
  const grouped = numberFormatter(locale).format(Number(whole));
  if (decimals === undefined) return grouped;
  return `${grouped}${separator}${localizeDigits(decimals, locale)}`;
};

export { cleanAmount, inGroups, onlyDigits, roundedText, showAmount, toNumber, typedAmount };
