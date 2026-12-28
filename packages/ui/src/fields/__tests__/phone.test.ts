import { readPhone, type PhoneCountry } from '../phone';

const COUNTRIES: readonly PhoneCountry[] = [
  { code: 'US', name: 'United States', dialCode: '1' },
  { code: 'CA', name: 'Canada', dialCode: '1' },
  { code: 'PT', name: 'Portugal', dialCode: '351' },
];

describe('readPhone', () => {
  it('takes the country from a pasted number', () => {
    expect(readPhone('+351 912 345 678', 'US', COUNTRIES)).toEqual({
      country: 'PT',
      number: '912 345 678',
    });
  });

  it('stays in the chosen country when others share its code', () => {
    expect(readPhone('+1 604 555 0123', 'CA', COUNTRIES)).toEqual({
      country: 'CA',
      number: '604 555 0123',
    });
  });

  it('leaves a code it does not know in place', () => {
    expect(readPhone('+999 1', 'PT', COUNTRIES)).toEqual({ country: 'PT', number: '+999 1' });
  });

  it('drops letters and reads Arabic digits', () => {
    expect(readPhone('tel ٩١٢', 'PT', COUNTRIES)).toEqual({ country: 'PT', number: '912' });
  });
});
