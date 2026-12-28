import { isolate, verbatim } from '../bidi';

describe('isolate', () => {
  it('lets the first letter decide, and Arabic digits run right to left', () => {
    expect(isolate('Anna 2')).toBe('\u2068Anna 2\u2069');
    expect(isolate('٦ أمتار')).toBe('\u2068٦ أمتار\u2069');
    expect(isolate('٦°')).toBe('\u2067٦°\u2069');
    expect(isolate('6°')).toBe('\u20686°\u2069');
  });

  it('leaves a text alone that has its marks', () => {
    expect(isolate(isolate('٦°'))).toBe('\u2067٦°\u2069');
    expect(isolate(verbatim('+962'))).toBe('\u2066+962\u2069');
  });
});
