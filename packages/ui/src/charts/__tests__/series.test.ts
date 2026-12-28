import { seriesColor } from '../series';

describe('seriesColor', () => {
  it('gives nine parts a color each', () => {
    const colors = Array.from({ length: 9 }, (_, index) => seriesColor(index));
    expect(new Set(colors).size).toBe(9);
  });
});
