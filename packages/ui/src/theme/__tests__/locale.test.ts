import { localeWith } from '../locale';

describe('localeWith', () => {
  it('leaves the locale alone when nothing is chosen', () => {
    expect(localeWith('ar-u-ca-gregory', {})).toBe('ar-u-ca-gregory');
  });

  it('puts the digits in place of the ones that were there', () => {
    expect(localeWith('en-GB', { numerals: 'arab' })).toBe('en-GB-u-nu-arab');
    expect(localeWith('ar-u-nu-latn', { numerals: 'arab' })).toBe('ar-u-nu-arab');
    expect(localeWith('ar-EG-u-nu-latn-ca-gregory', { numerals: 'arab' })).toBe(
      'ar-EG-u-ca-gregory-nu-arab',
    );
  });

  it.each([
    ['ar', 'levant', 'ar-SY'],
    ['ar-LB', 'levant', 'ar-LB'],
    ['ar-Arab-EG', 'levant', 'ar-SY'],
    ['ar', 'gulf', 'ar'],
    ['ar-EG', 'gulf', 'ar-EG'],
    ['ar-MA', 'gulf', 'ar-AE'],
    ['ar', 'maghreb', 'ar-DZ'],
    ['ar-tn', 'maghreb', 'ar-tn'],
  ] as const)('finds a country for %s with %s names', (locale, monthNames, expected) => {
    expect(localeWith(locale, { monthNames, numerals: 'arab' })).toBe(`${expected}-u-nu-arab`);
  });

  it('keeps the digits of the locale when only the month names change', () => {
    expect(localeWith('ar-EG', { monthNames: 'maghreb' })).toBe('ar-DZ-u-nu-arab');
    expect(localeWith('ar-DZ', { monthNames: 'levant' })).toBe('ar-SY-u-nu-latn');
    expect(localeWith('ar-EG-u-nu-latn', { monthNames: 'levant' })).toBe('ar-SY-u-nu-latn');
  });

  it('has month names for Arabic only', () => {
    expect(localeWith('en-GB', { monthNames: 'levant' })).toBe('en-GB');
    expect(localeWith('arn-CL', { monthNames: 'levant' })).toBe('arn-CL');
  });
});
