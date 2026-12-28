import { type Numerals } from '../theme';

const BETWEEN_DIGITS: RegExp = /(\d)([.,'’\s])(?=\d)/g;
const PERCENT: RegExp = /\u200e?%\u200e?/g;

/** `zero` is the zero of the digits to write. */
const withZero = (text: string, zero: string): string =>
  text.replace(/\d/g, (digit) => String.fromCharCode(zero.charCodeAt(0) + Number(digit)));

/** Arabic, Persian and full-width digits as 0 to 9. */
const westernDigits = (text: string): string =>
  text.replace(/[٠-٩۰-۹０-９]/g, (digit) => String((digit.codePointAt(0) ?? 0) & 15));

/** `decimalMark` is what a number has before its decimals. A date has none and keeps its marks. */
const toNumerals = (text: string, numerals: Numerals, decimalMark: string = ''): string => {
  if (numerals === 'latn') {
    return westernDigits(text)
      .replace(/٫/g, '.')
      .replace(/٬/g, ',')
      .replace(/٪\u061c?/g, '%');
  }
  const marked =
    decimalMark === ''
      ? text
      : text.replace(
          BETWEEN_DIGITS,
          (_match, digit: string, mark: string) => `${digit}${mark === decimalMark ? '٫' : '٬'}`,
        );
  return withZero(marked, '٠').replace(PERCENT, '٪\u061c');
};

export { toNumerals, westernDigits, withZero };
