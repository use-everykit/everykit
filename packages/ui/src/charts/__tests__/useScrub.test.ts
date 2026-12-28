import { indexAfterArrow } from '../useScrub';

describe('indexAfterArrow', () => {
  it('moves one value and stops at the ends', () => {
    expect(indexAfterArrow('ArrowRight', 3, 5, false)).toBe(4);
    expect(indexAfterArrow('ArrowRight', 4, 5, false)).toBe(4);
    expect(indexAfterArrow('ArrowLeft', 0, 5, false)).toBe(0);
    expect(indexAfterArrow('End', 1, 5, false)).toBe(4);
    expect(indexAfterArrow('Home', 3, 5, false)).toBe(0);
  });

  it('turns left and right around for languages that start on the right', () => {
    expect(indexAfterArrow('ArrowRight', 3, 5, true)).toBe(2);
    expect(indexAfterArrow('ArrowUp', 3, 5, true)).toBe(4);
  });

  it('leaves other keys to the page', () => {
    expect(indexAfterArrow('Tab', 3, 5, false)).toBeUndefined();
  });
});
