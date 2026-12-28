import { Platform } from 'react-native';

/** Text sizes, and what Android 14 makes of them at three settings. It draws straight lines between. */
const SIZES: readonly number[] = [0, 8, 10, 12, 14, 18, 20, 24, 30, 100];
const ENLARGED: ReadonlyMap<number, readonly number[]> = new Map<number, readonly number[]>([
  [1, SIZES],
  [1.5, [0, 12, 15, 18, 22, 24, 26, 28, 30, 100]],
  [1.8, [0, 14.4, 18, 21.6, 24.4, 27.6, 30.8, 32.8, 34.8, 100]],
  [2, [0, 16, 20, 24, 26, 30, 34, 36, 38, 100]],
]);

/** Below this Android makes all text larger by the same factor. */
const MIN_CURVED: number = 1.03;
const CURVED_SINCE: number = 34;

const isCurved = (fontScale: number): boolean =>
  Platform.OS === 'android' && Platform.Version >= CURVED_SINCE && fontScale >= MIN_CURVED;

/** Reads a value off the line through the points, which goes on the same way after the last one. */
const along = (from: readonly number[], to: readonly number[], value: number): number => {
  const after = from.findIndex((point) => point >= value);
  const end = after === -1 ? from.length - 1 : Math.max(1, after);
  const [x0 = 0, x1 = 1] = from.slice(end - 1, end + 1);
  const [y0 = 0, y1 = 1] = to.slice(end - 1, end + 1);
  return y0 + ((value - x0) * (y1 - y0)) / (x1 - x0);
};

const enlargedSizes = (fontScale: number): readonly number[] => {
  const settings = [...ENLARGED.keys()];
  const scale = Math.min(fontScale, 2);
  return SIZES.map((_size, index) =>
    along(
      settings,
      [...ENLARGED.values()].map((sizes) => sizes[index] ?? 0),
      scale,
    ),
  );
};

let latest: { readonly fontScale: number; readonly sizes: readonly number[] } | undefined;

/** The setting of the phone hardly ever changes, so the last curve is kept. */
const curveOf = (fontScale: number): readonly number[] => {
  if (latest?.fontScale !== fontScale) latest = { fontScale, sizes: enlargedSizes(fontScale) };
  return latest.sizes;
};

/**
 * With large text Android 14 enlarges small sizes more than big ones. React Native treats the height
 * of a line as one more size, so lines grow less than their letters and cut off the dots of Arabic.
 * This returns the height to ask for to keep the lines in proportion.
 */
const androidLineHeight = (
  lineHeight: number,
  fontSize: number,
  fontScale: number,
  maxScale: number = Infinity,
): number => {
  if (!isCurved(fontScale) || fontSize === 0) return lineHeight;
  const curve = curveOf(fontScale);
  const scale = Math.min(along(SIZES, curve, fontSize) / fontSize, maxScale);
  return along(curve, SIZES, lineHeight * scale);
};

export { androidLineHeight };
