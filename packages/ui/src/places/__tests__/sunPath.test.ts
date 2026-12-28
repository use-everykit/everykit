import { toMinutes } from '../../dates';
import { lightAt, SUN_BOX, sunPoint } from '../sunPath';

const at = (time: string, sunrise: string, sunset: string): ReturnType<typeof lightAt> =>
  lightAt(toMinutes(time), toMinutes(sunrise), toMinutes(sunset));

describe('lightAt', () => {
  it('counts down to the sunset by day and to the next sunrise by night', () => {
    expect(at('14:10', '08:01', '17:26')).toEqual({ isUp: true, left: 196 });
    expect(at('23:01', '08:01', '17:26')).toEqual({ isUp: false, left: 540 });
    expect(at('07:01', '08:01', '17:26')).toEqual({ isUp: false, left: 60 });
  });

  it('is dark from the minute the sun sets', () => {
    expect(at('08:01', '08:01', '17:26').isUp).toBe(true);
    expect(at('17:26', '08:01', '17:26').isUp).toBe(false);
  });

  it('knows a sun that sets after midnight', () => {
    expect(at('23:50', '03:10', '00:20')).toEqual({ isUp: true, left: 30 });
    expect(at('00:10', '03:10', '00:20')).toEqual({ isUp: true, left: 10 });
    expect(at('01:10', '03:10', '00:20')).toEqual({ isUp: false, left: 120 });
  });
});

describe('sunPoint', () => {
  it('meets the ground when the sun rises and sets, also after midnight', () => {
    for (const [sunrise, sunset] of [
      [481, 1046],
      [190, 20],
    ] as const) {
      expect(sunPoint(sunrise, sunrise, sunset, SUN_BOX.width).y).toBeCloseTo(SUN_BOX.ground);
      expect(sunPoint(sunset, sunrise, sunset, SUN_BOX.width).y).toBeCloseTo(SUN_BOX.ground);
    }
  });

  it('stays inside the box on the longest and the shortest days', () => {
    for (const [sunrise, sunset] of [
      [372, 1238],
      [190, 20],
      [660, 780],
    ] as const) {
      const heights = Array.from(
        { length: 72 },
        (_, index) => sunPoint(index * 20, sunrise, sunset, SUN_BOX.width).y,
      );
      expect(Math.min(...heights)).toBeGreaterThan(12);
      expect(Math.max(...heights)).toBeLessThan(SUN_BOX.height - 12);
    }
  });
});
