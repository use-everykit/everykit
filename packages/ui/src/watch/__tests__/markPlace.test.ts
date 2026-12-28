import { markPlace, scrolledShare } from '../markPlace';

describe('scrolledShare', () => {
  it('goes from 0 to 1 and stays there when the page is pulled further', () => {
    expect(scrolledShare(0, 192, 592)).toBe(0);
    expect(scrolledShare(200, 192, 592)).toBe(0.5);
    expect(scrolledShare(400, 192, 592)).toBe(1);
    expect(scrolledShare(430, 192, 592)).toBe(1);
    expect(scrolledShare(-15, 192, 592)).toBe(0);
  });

  it('gives the same number for a small move', () => {
    expect(scrolledShare(202, 192, 592)).toBe(scrolledShare(200, 192, 592));
  });

  it('is 0 when everything fits', () => {
    expect(scrolledShare(5, 192, 150)).toBe(0);
  });
});

describe('markPlace', () => {
  it('shows nothing before the first layout or when everything fits', () => {
    expect(markPlace(0, 0, 300)).toBeUndefined();
    expect(markPlace(0, 192, 192)).toBeUndefined();
  });

  it('ends where the track ends', () => {
    expect(markPlace(1, 192, 384)).toEqual({ start: 0.5, length: 0.5 });
  });

  it('stays long enough to see on a long page', () => {
    expect(markPlace(1, 192, 9600)).toEqual({ start: 0.8, length: 0.2 });
  });
});
