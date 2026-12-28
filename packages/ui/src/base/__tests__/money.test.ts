import { formatMoney } from '../money';

/** The marks that keep the sign in place cannot be seen. */
const visible = (text: string): string => text.replace(/[\u2068\u2069]/g, '');

describe('formatMoney', () => {
  it.each([
    [2318.4, {}, '€2,318.40'],
    [-4, {}, '−€4.00'],
    [1904, { signed: true }, '+€1,904.00'],
    [0, { signed: true }, '€0.00'],
    [39, { short: true }, '€39'],
    [39.5, { short: true }, '€39.50'],
  ])('writes %d with %j as %s', (amount, options, expected) => {
    expect(visible(formatMoney(amount, 'EUR', 'en', options))).toBe(expected);
  });

  it('gives a currency without cents none', () => {
    expect(formatMoney(1200, 'JPY', 'en')).toBe('¥1,200');
  });
});
