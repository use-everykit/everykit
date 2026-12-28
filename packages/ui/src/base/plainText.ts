import { westernDigits } from './numerals';

/** Letters at the end of a word that many people type as another one: قطه for قطة, علي for على. */
const SIMPLE_ENDINGS: Readonly<Record<string, string>> = { ة: 'ه', ى: 'ي' };

/** Without accents and capitals, so that typing "malmo" finds Malmö, and ٣١ finds +31. */
const plainText = (text: string): string =>
  westernDigits(text)
    .normalize('NFD')
    .replace(/[\p{M}\u2066-\u2069]/gu, '')
    .replace(/[ةى]/g, (letter) => SIMPLE_ENDINGS[letter] ?? letter)
    .toLowerCase();

export { plainText };
