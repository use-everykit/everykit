import { inGroups, onlyDigits } from './numbers';

interface CardDetails {
  /** Digits only. */
  readonly number: string;
  /** Month and year as four digits, such as 0828. */
  readonly expiry: string;
  readonly code: string;
}

interface CardShape {
  readonly groups: readonly number[];
  readonly codeLength: number;
}

const AMERICAN_EXPRESS: RegExp = /^3[47]/;

const cardShape = (number: string): CardShape =>
  AMERICAN_EXPRESS.test(number)
    ? { groups: [4, 6, 5], codeLength: 4 }
    : { groups: [4, 4, 4, 4], codeLength: 3 };

const cardLength = (number: string): number =>
  cardShape(number).groups.reduce((sum, size) => sum + size, 0);

/** The Luhn check, which catches a wrong digit and most swapped neighbors. */
const addsUp = (number: string): boolean => {
  const sum = Array.from(number)
    .reverse()
    .map((digit, index) => (index % 2 === 0 ? Number(digit) : Number(digit) * 2))
    .reduce((total, value) => total + (value > 9 ? value - 9 : value), 0);
  return sum % 10 === 0;
};

const isCardNumber = (number: string): boolean =>
  number.length === cardLength(number) && addsUp(number);

const formatCardNumber = (number: string): string => inGroups(number, cardShape(number).groups);

const formatExpiry = (expiry: string): string =>
  expiry.length > 2 ? `${expiry.slice(0, 2)}/${expiry.slice(2)}` : expiry;

/** Nobody means the month 40, so a first digit above 1 gets its zero. */
const readExpiry = (typed: string): string => {
  const digits = onlyDigits(typed);
  return (/^[2-9]/.test(digits) ? `0${digits}` : digits).slice(0, 4);
};

const hasWrongMonth = (expiry: string): boolean =>
  expiry.length >= 2 && !/^(0[1-9]|1[0-2])/.test(expiry);

const isCardComplete = ({ number, expiry, code }: CardDetails): boolean =>
  isCardNumber(number) &&
  expiry.length === 4 &&
  !hasWrongMonth(expiry) &&
  code.length === cardShape(number).codeLength;

export {
  cardLength,
  cardShape,
  formatCardNumber,
  formatExpiry,
  hasWrongMonth,
  isCardComplete,
  isCardNumber,
  readExpiry,
  type CardDetails,
};
