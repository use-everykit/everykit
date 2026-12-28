import { checkIban, formatIban, isIban, readIban } from '../iban';

describe('isIban', () => {
  it.each([
    'GB29 NWBK 6016 1331 9268 19',
    'DE89 3704 0044 0532 0130 00',
    'NO93 8601 1117 947',
    'MT84 MALT 0110 0001 2345 MTLC AST0 01S',
  ])('accepts %s', (iban) => {
    expect(isIban(iban)).toBe(true);
  });

  it('notices two swapped characters', () => {
    expect(isIban('GB29 NWBK 6016 1331 9286 19')).toBe(false);
  });
});

describe('checkIban', () => {
  it('counts what is missing once the country is known', () => {
    expect(checkIban('D')).toEqual({ kind: 'start' });
    expect(checkIban('ZZ12')).toEqual({ kind: 'start' });
    expect(checkIban('DE8937')).toEqual({ kind: 'short', missing: 16 });
  });

  it('refuses a number that is too long for its country', () => {
    expect(checkIban('NO93860111179471')).toEqual({ kind: 'wrong' });
  });
});

it('reads small letters and shows groups of four', () => {
  expect(readIban('de89 3704-00')).toBe('DE89370400');
  expect(formatIban('DE89370400')).toBe('DE89 3704 00');
  expect(formatIban('DE893704')).toBe('DE89 3704');
});
