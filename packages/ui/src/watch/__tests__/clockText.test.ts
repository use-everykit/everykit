import { clockDigits, dayHalf, hourText } from '../clockText';

describe('clock text', () => {
  it('counts to 12 or to 24 as the locale does', () => {
    expect(clockDigits('19:05', 'en-US')).toBe('7:05');
    expect(clockDigits('00:30', 'en-US')).toBe('12:30');
    expect(clockDigits('19:05', 'nl')).toBe('19:05');
    expect(clockDigits('00:08', 'nl')).toBe('00:08');
    expect(hourText(12, 'en-US')).toBe('12');
  });

  it('names the half of the day only where it is needed', () => {
    expect(dayHalf('06:45', 'en-US')).toBe('AM');
    expect(dayHalf('18:45', 'en-US')).toBe('PM');
    expect(dayHalf('18:45', 'ar-SY-u-nu-arab')).toBe('م');
    expect(dayHalf('18:45', 'nl')).toBe('');
  });

  it('writes the digits of the locale', () => {
    expect(clockDigits('19:05', 'ar-SY-u-nu-arab')).toBe('٧:٠٥');
  });
});
