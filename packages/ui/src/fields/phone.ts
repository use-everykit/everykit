import { westernDigits } from '../base';

interface PhoneCountry {
  /** Two letters, such as PT. */
  readonly code: string;
  readonly name: string;
  /** Without the plus, such as 351. */
  readonly dialCode: string;
  /** A number of the usual length, shown while the field is empty. */
  readonly example?: string;
}

interface PhoneNumber {
  readonly country: string;
  /** Without the country code, with the spaces that people type. */
  readonly number: string;
}

/** Someone who pastes a whole number, such as +44 20 7946 0958, also gets its country. */
const readPhone = (
  typed: string,
  country: string,
  countries: readonly PhoneCountry[],
): PhoneNumber => {
  const text = westernDigits(typed)
    .replace(/[^\d\s()+-]/g, '')
    .trimStart();
  if (!text.startsWith('+')) return { country, number: text.replace(/\+/g, '') };

  const compact = text.replace(/[^\d]/g, '');
  const candidates = countries.filter(({ dialCode }) => compact.startsWith(dialCode));
  const longest = Math.max(0, ...candidates.map(({ dialCode }) => dialCode.length));
  const best = candidates.filter(({ dialCode }) => dialCode.length === longest);
  // Several countries can share a code, as the United States and Canada do.
  const found = best.find(({ code }) => code === country) ?? best[0];
  if (found === undefined) return { country, number: text };

  const afterCode = new RegExp(`^\\D*${Array.from(found.dialCode).join('\\D*')}[\\s-]*`);
  return { country: found.code, number: text.replace(afterCode, '') };
};

export { readPhone, type PhoneCountry, type PhoneNumber };
