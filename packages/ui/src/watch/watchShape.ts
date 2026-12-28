import { createContext, useContext } from 'react';
import { useWindowDimensions } from 'react-native';

interface WatchShape {
  readonly width: number;
  readonly height: number;
  readonly isRound: boolean;
}

/** A watch that is drawn on a phone or a web page, such as in the app that goes with it. */
const FramedWatchContext = createContext<WatchShape | null>(null);

/**
 * The screen of the watch, in points.
 *
 * React Native cannot tell whether a screen is round. One that is as wide as it is high counts as
 * round, as nearly every watch with Wear OS is. Pass `round` for the few that are square.
 */
const useWatchShape = (round?: boolean): WatchShape => {
  const { width, height } = useWindowDimensions();
  const framed = useContext(FramedWatchContext);
  const shape = framed ?? { width, height, isRound: width === height };
  return round === undefined ? shape : { ...shape, isRound: round };
};

/** How far the edge of a round screen comes in at `depth` from the top or the bottom. */
const edgeAt = (diameter: number, depth: number): number => {
  const radius = diameter / 2;
  const fromCenter = radius - Math.min(depth, radius);
  return radius - Math.sqrt(radius ** 2 - fromCenter ** 2);
};

/** Room around what a watch shows. */
interface WatchRoom {
  /** Beside rows and buttons. */
  readonly side: number;
  /** Above the first row and below the last one. */
  readonly end: number;
}

const SIDE_SHARE: number = 0.052;
/** The corner radius of the first and last row in the usual theme. */
const ROW_CORNER: number = 24;

/** Below which depth a row with round corners lies wholly inside a round screen. */
const rowEnd = (diameter: number, side: number): number => {
  const corner = diameter / 2 - ROW_CORNER;
  return Math.ceil(corner - Math.sqrt(corner ** 2 - (corner - side) ** 2));
};

const watchRoom = ({ width, isRound }: WatchShape): WatchRoom => {
  if (!isRound) return { side: 8, end: 12 };
  const side = Math.round(width * SIDE_SHARE);
  return { side, end: rowEnd(width, side) };
};

export { edgeAt, FramedWatchContext, useWatchShape, watchRoom, type WatchRoom, type WatchShape };
