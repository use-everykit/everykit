interface Point {
  readonly x: number;
  readonly y: number;
}

/** What a chart shows from its bottom to its top. */
interface Domain {
  readonly low: number;
  readonly high: number;
}

interface Box {
  readonly width: number;
  readonly height: number;
}

/** Steps that people count in. */
const ROUND_STEPS: readonly number[] = [1, 2, 2.5, 5, 10];

/** Hides the noise of sums such as 0.1 + 0.2. */
const clean = (value: number): number => Number(value.toPrecision(12));

/** Round values for the lines behind a chart, about three of them. The first is not above `low`. */
const niceTicks = ({ low, high }: Domain): readonly number[] => {
  if (high <= low) return [low];
  const roughStep = (high - low) / 2;
  const magnitude = 10 ** Math.floor(Math.log10(roughStep));
  const closest = ROUND_STEPS.reduce((best, step) =>
    Math.abs(step * magnitude - roughStep) < Math.abs(best * magnitude - roughStep) ? step : best,
  );
  const step = closest * magnitude;
  const first = Math.floor(clean(low / step));
  const last = Math.floor(clean(high / step));
  return Array.from({ length: last - first + 1 }, (_, index) => clean((first + index) * step));
};

const shareIn = ({ low, high }: Domain, value: number): number =>
  high === low ? 0 : (value - low) / (high - low);

/** `position` counts the values of the chart, and may lie between two of them. */
const pointAt = (
  position: number,
  value: number,
  count: number,
  domain: Domain,
  { width, height }: Box,
): Point => ({
  x: count > 1 ? (position / (count - 1)) * width : width / 2,
  y: height - shareIn(domain, value) * height,
});

const spot = ({ x, y }: Point): string => `${x.toFixed(1)} ${y.toFixed(1)}`;

const linePath = (points: readonly Point[]): string =>
  points.map((point, index) => `${index === 0 ? 'M' : 'L'}${spot(point)}`).join('');

/** For values that hold until they change, such as a price. */
const stepPath = (points: readonly Point[]): string =>
  points
    .map((point, index) =>
      index === 0 ? `M${spot(point)}` : `H${point.x.toFixed(1)}V${point.y.toFixed(1)}`,
    )
    .join('');

export { linePath, niceTicks, pointAt, shareIn, stepPath, type Box, type Domain, type Point };
