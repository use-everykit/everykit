import { numberFormatter } from '../formatters';

describe('numberFormatter', () => {
  it('leaves an English sentence with Arabic digits in its order', () => {
    const percent = numberFormatter('en-u-nu-arab', { style: 'percent' });
    expect(percent.format(0.74)).toBe('٧٤٪');
    expect(percent.format(-0.74)).not.toContain('\u061c');
  });

  it('keeps the marks where the page reads from the right', () => {
    expect(numberFormatter('ar-u-nu-arab', { style: 'percent' }).format(0.74)).toBe('٧٤٪\u061c');
  });
});
