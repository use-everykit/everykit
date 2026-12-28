interface Scale {
  readonly min: number;
  readonly max: number;
  readonly step: number;
}

const PAGE: number = 10;

const shareOf = (value: number, { min, max }: Scale): number =>
  max > min ? Math.min(1, Math.max(0, (value - min) / (max - min))) : 0;

/** Steps such as 0.1 add up to 0.30000000000000004. */
const clean = (value: number): number => Number(value.toPrecision(12));

/** The closest step to `value`. The end of the scale counts as one even between two steps. */
const snap = (value: number, { min, max, step }: Scale): number => {
  if (value >= max) return max;
  const snapped = min + Math.round((value - min) / step) * step;
  return clean(Math.min(max, Math.max(min, snapped)));
};

const valueAt = (share: number, scale: Scale): number =>
  snap(scale.min + share * (scale.max - scale.min), scale);

/** The parts of a scale cut into `count` that lie wholly between two places on it. */
const wholeParts = (
  start: number,
  end: number,
  count: number,
): readonly [first: number, after: number] => [
  Math.ceil(clean(start * count)),
  Math.floor(clean(end * count)),
];

/** Where a key of the keyboard moves a slider, or undefined for any other key. */
const valueAfterKey = (
  key: string,
  value: number,
  scale: Scale,
  isMirrored: boolean,
): number | undefined => {
  const moves: Readonly<Record<string, number>> = {
    ArrowUp: 1,
    ArrowDown: -1,
    ArrowRight: isMirrored ? -1 : 1,
    ArrowLeft: isMirrored ? 1 : -1,
    PageUp: PAGE,
    PageDown: -PAGE,
    Home: -Infinity,
    End: Infinity,
  };
  const move = moves[key];
  if (move === undefined) return undefined;
  return snap(Math.min(scale.max, Math.max(scale.min, value + move * scale.step)), scale);
};

export { shareOf, snap, valueAfterKey, valueAt, wholeParts, type Scale };
