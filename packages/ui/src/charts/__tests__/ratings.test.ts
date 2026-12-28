import { averageRating } from '../ratings';

describe('averageRating', () => {
  it('weighs the stars by how often they were given', () => {
    expect(averageRating([9, 5, 14, 61, 212])).toBeCloseTo(4.535, 3);
    expect(averageRating([0, 0, 0, 0, 3])).toBe(5);
  });

  it('is zero before the first rating', () => {
    expect(averageRating([0, 0, 0, 0, 0])).toBe(0);
  });
});
