import { DAY } from '../dates';

interface Light {
  readonly isUp: boolean;
  /** Minutes until the sun sets, or until it rises when it is down. */
  readonly left: number;
}

interface SunPoint {
  readonly x: number;
  readonly y: number;
}

const SUN_BOX = { width: 340, height: 172, ground: 78 } as const;
const HEIGHT: number = 66;
/** Keeps the whole sun inside the box. */
const EDGE: number = 14;
/** Minutes between two points of the curve. */
const STEP: number = 20;

const wrap = (minutes: number): number => ((minutes % DAY) + DAY) % DAY;

/** All in minutes since midnight. In the far north the sun may set after midnight. */
const lightAt = (minutes: number, sunrise: number, sunset: number): Light => {
  const isUp = wrap(minutes - sunrise) < wrap(sunset - sunrise);
  return { isUp, left: wrap((isUp ? sunset : sunrise) - minutes) };
};

/** Flattens the curve where the noon of a long day or the midnight of a short one needs more room. */
const curveHeight = (cosAtRise: number): number =>
  Math.min(
    HEIGHT,
    (SUN_BOX.ground - EDGE) / (1 - cosAtRise),
    (SUN_BOX.height - SUN_BOX.ground - EDGE) / (1 + cosAtRise),
  );

/** Where the sun stands, with the ground at the height it has when it rises and sets. */
const sunPoint = (minutes: number, sunrise: number, sunset: number, width: number): SunPoint => {
  const halfDay = wrap(sunset - sunrise) / 2;
  const angle = (fromNoon: number): number => Math.cos((fromNoon / DAY) * 2 * Math.PI);
  const atRise = angle(halfDay);
  const height = angle(minutes - sunrise - halfDay) - atRise;
  return { x: (minutes / DAY) * width, y: SUN_BOX.ground - height * curveHeight(atRise) };
};

const sunPath = (
  from: number,
  until: number,
  sunrise: number,
  sunset: number,
  width: number,
): string => {
  const count = Math.max(1, Math.ceil((until - from) / STEP));
  return Array.from({ length: count + 1 }, (_, index) => {
    const { x, y } = sunPoint(from + ((until - from) * index) / count, sunrise, sunset, width);
    return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join('');
};

/** The part of the path that is above the ground, in two pieces when it runs past midnight. */
const daylightPath = (sunrise: number, sunset: number, width: number): string =>
  sunrise < sunset
    ? sunPath(sunrise, sunset, sunrise, sunset, width)
    : sunPath(0, sunset, sunrise, sunset, width) + sunPath(sunrise, DAY, sunrise, sunset, width);

export { daylightPath, lightAt, SUN_BOX, sunPath, sunPoint };
