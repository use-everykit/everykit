import { plainText } from '../plainText';

describe('plainText', () => {
  it('drops accents and capitals', () => {
    expect(plainText('Malmö')).toBe('malmo');
  });

  it('finds Arabic words however they are typed', () => {
    expect(plainText('قطة')).toBe(plainText('قطه'));
    expect(plainText('مستشفى')).toBe(plainText('مستشفي'));
    expect(plainText('أسوان')).toBe(plainText('اسوان'));
    expect(plainText('عمّان')).toBe(plainText('عمان'));
  });

  it('reads the digits of every script', () => {
    expect(plainText('+٣١')).toBe('+31');
  });
});
