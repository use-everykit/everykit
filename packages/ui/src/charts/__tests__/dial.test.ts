import { dialPath, pointOnDial } from '../dial';

const CENTER = { x: 100, y: 100 };

describe('pointOnDial', () => {
  it.each([
    [0, 50, 100],
    [0.5, 100, 50],
    [1, 150, 100],
  ])('puts %d at %d, %d', (share, x, y) => {
    const point = pointOnDial(CENTER, 50, share);
    expect(point.x).toBeCloseTo(x);
    expect(point.y).toBeCloseTo(y);
  });
});

describe('dialPath', () => {
  it('runs over the top', () => {
    expect(dialPath(CENTER, 50, 0, 0.5)).toBe('M50.0 100.0A50 50 0 0 1 100.0 50.0');
  });
});
