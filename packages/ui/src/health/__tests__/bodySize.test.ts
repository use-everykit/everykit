import { fromFeet, fromPounds, toFeet, toPounds } from '../bodySize';

describe('body size', () => {
  it.each([95, 150, 201, 333])('gives %i pounds back after going through kilos', (pounds) => {
    expect(toPounds(fromPounds(pounds))).toBe(pounds);
  });

  it('gives every height back after going through centimeters', () => {
    for (let total = 36; total < 96; total += 1) {
      const height = { feet: Math.floor(total / 12), inches: total % 12 };
      expect(toFeet(fromFeet(height))).toEqual(height);
    }
  });

  it('carries inches over to the next foot', () => {
    expect(toFeet(182.7)).toEqual({ feet: 6, inches: 0 });
  });

  it('has no height once both sides are empty', () => {
    expect(fromFeet({ feet: undefined, inches: undefined })).toBeUndefined();
    expect(fromFeet({ feet: undefined, inches: 0 })).toBeUndefined();
    expect(fromFeet({ feet: 5, inches: undefined })).toBe(152.4);
  });
});
