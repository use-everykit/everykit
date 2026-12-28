import { linePath, niceTicks, pointAt, shareIn, stepPath } from '../scales';

describe('niceTicks', () => {
  it.each([
    [0, 236, [0, 100, 200]],
    [50, 100, [50, 75, 100]],
    [0, 21800, [0, 10000, 20000]],
    [0, 0.6, [0, 0.25, 0.5]],
    [-30, 40, [-50, -25, 0, 25]],
    [7, 7, [7]],
  ])('from %d to %d', (low, high, expected) => {
    expect(niceTicks({ low, high })).toEqual(expected);
  });

  it('never starts above the lowest value', () => {
    for (let low = -20; low < 20; low += 0.7) {
      expect(niceTicks({ low, high: 31.3 })[0]).toBeLessThanOrEqual(low);
    }
  });
});

describe('pointAt', () => {
  const box = { width: 300, height: 100 };

  it('puts the first value at the start and the highest at the top', () => {
    expect(pointAt(0, 0, 4, { low: 0, high: 50 }, box)).toEqual({ x: 0, y: 100 });
    expect(pointAt(3, 50, 4, { low: 0, high: 50 }, box)).toEqual({ x: 300, y: 0 });
  });

  it('centers a value that is alone', () => {
    expect(pointAt(0, 5, 1, { low: 0, high: 10 }, box)).toEqual({ x: 150, y: 50 });
  });

  it('lays equal values on the bottom', () => {
    expect(shareIn({ low: 7, high: 7 }, 7)).toBe(0);
  });
});

describe('paths', () => {
  const points = [
    { x: 0, y: 10 },
    { x: 20, y: 4.25 },
  ];

  it('goes straight to the next point', () => {
    expect(linePath(points)).toBe('M0.0 10.0L20.0 4.3');
  });

  it('holds the value until the next point', () => {
    expect(stepPath(points)).toBe('M0.0 10.0H20.0V4.3');
  });

  it('draws nothing without points', () => {
    expect(linePath([])).toBe('');
  });
});
