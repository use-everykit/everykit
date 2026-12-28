import { siteOf } from '../LinkPreview';

describe('siteOf', () => {
  it.each([
    ['https://coast-paper.example/harbour?from=mail', 'coast-paper.example'],
    ['http://www.lochem.example', 'lochem.example'],
    ['ferry.example#times', 'ferry.example'],
  ])('of %s is %s', (url, expected) => {
    expect(siteOf(url)).toBe(expected);
  });
});
