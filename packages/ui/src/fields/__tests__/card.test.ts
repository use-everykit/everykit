import {
  formatCardNumber,
  formatExpiry,
  hasWrongMonth,
  isCardComplete,
  isCardNumber,
  readExpiry,
} from '../card';

describe('isCardNumber', () => {
  it('checks the last digit', () => {
    expect(isCardNumber('4242424242424242')).toBe(true);
    expect(isCardNumber('4242424242424241')).toBe(false);
    expect(isCardNumber('424242424242')).toBe(false);
  });

  it('knows that American Express has 15 digits', () => {
    expect(isCardNumber('378282246310005')).toBe(true);
    expect(formatCardNumber('378282246310005')).toBe('3782 822463 10005');
  });
});

describe('the expiry', () => {
  it('gets the zero that people leave out', () => {
    expect(readExpiry('8')).toBe('08');
    expect(readExpiry('08/28')).toBe('0828');
    expect(readExpiry('1')).toBe('1');
  });

  it('shows the slash only once the year starts, so that it can be deleted', () => {
    expect(formatExpiry('08')).toBe('08');
    expect(formatExpiry('082')).toBe('08/2');
  });

  it('refuses the months 00 and 13', () => {
    expect(hasWrongMonth('00')).toBe(true);
    expect(hasWrongMonth('13')).toBe(true);
    expect(hasWrongMonth('12')).toBe(false);
  });
});

it('asks for four code digits with American Express', () => {
  const card = { number: '378282246310005', expiry: '0828', code: '123' };
  expect(isCardComplete(card)).toBe(false);
  expect(isCardComplete({ ...card, code: '1234' })).toBe(true);
});
