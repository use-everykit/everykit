import { shareOf, snap, valueAfterKey, valueAt } from '../scale';

const TENTHS = { min: 0, max: 1, step: 0.1 };
const UNEVEN = { min: 0, max: 10, step: 4 };

describe('snap', () => {
  it('leaves no rounding errors behind', () => {
    expect(snap(0.3, TENTHS)).toBe(0.3);
    expect(snap(0.68, TENTHS)).toBe(0.7);
  });

  it('counts the end as a step', () => {
    expect(snap(9, UNEVEN)).toBe(8);
    expect(snap(10, UNEVEN)).toBe(10);
    expect(valueAt(1, UNEVEN)).toBe(10);
  });

  it('starts counting at the lowest value', () => {
    expect(snap(4, { min: 1, max: 9, step: 2 })).toBe(5);
  });
});

describe('shareOf', () => {
  it('stays on the track for values outside of it', () => {
    expect(shareOf(-3, UNEVEN)).toBe(0);
    expect(shareOf(12, UNEVEN)).toBe(1);
  });

  it('starts at zero when there is nothing to divide', () => {
    expect(shareOf(0, { min: 0, max: 0, step: 1 })).toBe(0);
  });
});

describe('valueAfterKey', () => {
  const scale = { min: 0, max: 100, step: 5 };

  it('follows the reading direction', () => {
    expect(valueAfterKey('ArrowRight', 50, scale, false)).toBe(55);
    expect(valueAfterKey('ArrowRight', 50, scale, true)).toBe(45);
    expect(valueAfterKey('ArrowUp', 50, scale, true)).toBe(55);
  });

  it('jumps to the ends', () => {
    expect(valueAfterKey('Home', 50, scale, false)).toBe(0);
    expect(valueAfterKey('End', 50, scale, false)).toBe(100);
    expect(valueAfterKey('PageUp', 70, scale, false)).toBe(100);
  });

  it('leaves other keys alone', () => {
    expect(valueAfterKey('Tab', 50, scale, false)).toBeUndefined();
  });
});
