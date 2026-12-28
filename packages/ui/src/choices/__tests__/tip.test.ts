import { tipOn } from '../tip';

describe('tipOn', () => {
  it('counts in whole cents', () => {
    expect(tipOn(64, 0.1, false)).toEqual({ tip: 6.4, total: 70.4 });
    expect(tipOn(19.99, 0.15, false)).toEqual({ tip: 3, total: 22.99 });
  });

  it('gives what rounding up adds to the tip', () => {
    expect(tipOn(64, 0.1, true)).toEqual({ tip: 7, total: 71 });
    expect(tipOn(50, 0.1, true)).toEqual({ tip: 5, total: 55 });
  });
});
