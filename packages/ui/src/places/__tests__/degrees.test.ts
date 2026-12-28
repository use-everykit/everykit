import { formatDegrees } from '../degrees';

it.each([
  [-3, 'en', '\u2068−3°\u2069'],
  [-0.4, 'en', '\u20680°\u2069'],
  [6, 'ar-SY-u-nu-arab', '\u2067٦°\u2069'],
  [-3, 'ar-SY-u-nu-arab', '\u2067\u061c−٣°\u2069'],
])('writes %d degrees in %s', (degrees, locale, text) => {
  expect(formatDegrees(degrees, locale)).toBe(text);
});
