import { isTooTight, scaleThatFits } from '../useColumnText';

const WEEK = ['Mon', 'Tue', 'Wed'];

describe('scaleThatFits', () => {
  it('stops growing before the longest name is wider than its column', () => {
    const scale = scaleThatFits(40, WEEK, 14, 2);
    expect(scale).toBeGreaterThan(1);
    expect(scale).toBeLessThan(1.4);
  });

  it('grows as far as it may in a wide column', () => {
    expect(scaleThatFits(200, WEEK, 14, 1.3)).toBe(1.3);
  });

  it('never makes the text smaller', () => {
    expect(scaleThatFits(0, WEEK, 14, 1.3)).toBe(1);
  });
});

describe('isTooTight', () => {
  it('finds the names too long for a watch but not for a small phone', () => {
    expect(isTooTight(29, WEEK, 14.5)).toBe(true);
    expect(isTooTight(40, WEEK, 14.5)).toBe(false);
  });

  it('waits for the first layout', () => {
    expect(isTooTight(0, WEEK, 14.5)).toBe(false);
  });
});
