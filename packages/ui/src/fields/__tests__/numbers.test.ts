import { cleanAmount, inGroups, roundedText, showAmount } from '../numbers';

describe('cleanAmount', () => {
  it.each([
    ['24.50', '24.50'],
    ['24,5', '24.5'],
    ['1,234.56', '1234.56'],
    ['1.234,56', '1234.56'],
    ['1,234', '1234'],
    ['1,234,567', '1234567'],
    ['1.239', '1.23'],
    ['007', '7'],
    ['.5', '0.5'],
    ['٢٤٫٥', '24.5'],
    ['€ 12', '12'],
    ['', ''],
  ])('reads %s as %s where a dot comes before the decimals', (typed, amount) => {
    expect(cleanAmount(typed, 2, '.')).toBe(amount);
  });

  it('reads the dot as thousands where a comma comes before the decimals', () => {
    expect(cleanAmount('1.234', 2, ',')).toBe('1234');
    expect(cleanAmount('1,239', 2, ',')).toBe('1.23');
    expect(cleanAmount('١٫٢٣٩', 2, '٫')).toBe('1.23');
    expect(cleanAmount('١٬٢٣٩', 2, '٫')).toBe('1239');
    expect(cleanAmount('1,239', 2, '٫')).toBe('1239');
  });

  it('drops the decimals of a currency without them', () => {
    expect(cleanAmount('1,234.56', 0, '.')).toBe('1234');
    expect(cleanAmount('1,234', 0, '.')).toBe('1234');
  });
});

describe('showAmount', () => {
  it('keeps a separator that waits for its decimals', () => {
    expect(showAmount('1234.', 'en', '.')).toBe('1,234.');
    expect(showAmount('1234.50', 'de', ',')).toBe('1.234,50');
    expect(showAmount('', 'en', '.')).toBe('0');
  });
});

it('leaves no empty group at the end', () => {
  expect(inGroups('42424', [4, 4, 4, 4])).toBe('4242 4');
});

it('rounds without zeros at the end', () => {
  expect(roundedText(2.0, 2)).toBe('2');
  expect(roundedText(232.2222, 1)).toBe('232.2');
});
