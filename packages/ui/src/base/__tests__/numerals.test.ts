import { toNumerals, westernDigits } from '../numerals';

// What Hermes gives on iOS, which ignores the digits in a tag such as ar-SY-u-nu-latn.
describe('toNumerals', () => {
  it('turns western numbers into Arabic ones', () => {
    expect(toNumerals('-1.234.567,5', 'arab', ',')).toBe('-١٬٢٣٤٬٥٦٧٫٥');
    expect(toNumerals('1,234.5', 'arab', '.')).toBe('١٬٢٣٤٫٥');
    expect(toNumerals('45\u200e%\u200e', 'arab', '.')).toBe('٤٥٪\u061c');
  });

  it('turns Arabic numbers into western ones', () => {
    expect(toNumerals('١٬٢٣٤٫٥', 'latn', '٫')).toBe('1,234.5');
    expect(toNumerals('٤٥٪\u061c', 'latn', '٫')).toBe('45%');
  });

  it('keeps the marks of a date', () => {
    expect(toNumerals('14.01.2027', 'arab')).toBe('١٤.٠١.٢٠٢٧');
  });
});

describe('westernDigits', () => {
  it('reads Arabic, Persian and full-width digits', () => {
    expect(westernDigits('٠٩ ۴ ７')).toBe('09 4 7');
  });
});
