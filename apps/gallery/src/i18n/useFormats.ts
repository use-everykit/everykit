import { dateFormatter, numberFormatter, useLocale } from '@everykit/ui';

interface Formats {
  readonly number: (value: number) => string;
  /** Leaves out the cents when there are none. */
  readonly money: (amount: number, currency: string) => string;
  /** Always with the cents, as in a list of prices. */
  readonly price: (amount: number, currency: string) => string;
  readonly degrees: (value: number) => string;
  /** `day` is an ISO day such as 2027-02-14. */
  readonly day: (day: string, options?: Intl.DateTimeFormatOptions) => string;
}

/** Writes numbers and days in sample texts with the chosen digits and month names. */
const useFormats = (): Formats => {
  const locale = useLocale();

  return {
    number: numberFormatter(locale).format,
    money: (amount, currency) =>
      numberFormatter(locale, {
        style: 'currency',
        currency,
        ...(Number.isInteger(amount) && { maximumFractionDigits: 0 }),
      }).format(amount),
    price: (amount, currency) =>
      numberFormatter(locale, { style: 'currency', currency }).format(amount),
    degrees: (value) =>
      `${numberFormatter(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value)}°`,
    day: (day, options = { day: 'numeric', month: 'long' }) =>
      dateFormatter(locale, { timeZone: 'UTC', ...options }).format(new Date(`${day}T00:00:00Z`)),
  };
};

export { useFormats, type Formats };
