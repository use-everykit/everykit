import { westernDigits } from '../base';

/** How many characters an account number has in each country, from the IBAN registry. */
const LENGTHS: Readonly<Record<string, number>> = {
  AD: 24,
  AE: 23,
  AL: 28,
  AT: 20,
  AZ: 28,
  BA: 20,
  BE: 16,
  BG: 22,
  BH: 22,
  BI: 27,
  BR: 29,
  BY: 28,
  CH: 21,
  CR: 22,
  CY: 28,
  CZ: 24,
  DE: 22,
  DJ: 27,
  DK: 18,
  DO: 28,
  EE: 20,
  EG: 29,
  ES: 24,
  FI: 18,
  FK: 18,
  FO: 18,
  FR: 27,
  GB: 22,
  GE: 22,
  GI: 23,
  GL: 18,
  GR: 27,
  GT: 28,
  HN: 28,
  HR: 21,
  HU: 28,
  IE: 22,
  IL: 23,
  IQ: 23,
  IS: 26,
  IT: 27,
  JO: 30,
  KW: 30,
  KZ: 20,
  LB: 28,
  LC: 32,
  LI: 21,
  LT: 20,
  LU: 20,
  LV: 21,
  LY: 25,
  MC: 27,
  MD: 24,
  ME: 22,
  MK: 19,
  MN: 20,
  MR: 27,
  MT: 31,
  MU: 30,
  NI: 28,
  NL: 18,
  NO: 15,
  OM: 23,
  PK: 24,
  PL: 28,
  PS: 29,
  PT: 25,
  QA: 29,
  RO: 24,
  RS: 22,
  RU: 33,
  SA: 24,
  SC: 31,
  SD: 18,
  SE: 24,
  SI: 19,
  SK: 24,
  SM: 27,
  SO: 23,
  ST: 25,
  SV: 28,
  TL: 23,
  TN: 24,
  TR: 26,
  UA: 29,
  VA: 22,
  VG: 24,
  XK: 20,
  YE: 30,
};

const LONGEST: number = 34;

type IbanState =
  | { readonly kind: 'start' | 'matches' | 'wrong' }
  | { readonly kind: 'short'; readonly missing: number };

const readIban = (typed: string): string =>
  westernDigits(typed)
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, LONGEST);

const formatIban = (iban: string): string => iban.replace(/(.{4})(?=.)/g, '$1 ');

/** The first four characters go to the end, letters count from 10, and 97 has to leave 1. */
const hasRightCheckDigits = (iban: string): boolean => {
  const digits = Array.from(`${iban.slice(4)}${iban.slice(0, 4)}`)
    .map((sign) => parseInt(sign, 36))
    .join('');
  return Array.from(digits).reduce((rest, digit) => (rest * 10 + Number(digit)) % 97, 0) === 1;
};

const checkIban = (iban: string): IbanState => {
  if (iban.length < 2) return { kind: 'start' };
  const length = LENGTHS[iban.slice(0, 2)];
  if (length === undefined) return { kind: 'start' };
  if (iban.length < length) return { kind: 'short', missing: length - iban.length };
  return { kind: iban.length === length && hasRightCheckDigits(iban) ? 'matches' : 'wrong' };
};

/** Takes the number with or without spaces. */
const isIban = (text: string): boolean => checkIban(readIban(text)).kind === 'matches';

export { checkIban, formatIban, isIban, readIban, type IbanState };
