import { gapForRing } from '../base';
import { type WatchShape } from './watchShape';

interface KeypadShape {
  /** Above the first row, for the dots. */
  readonly top: number;
  readonly keyHeight: number;
  /** The widths of the four rows from top to bottom. */
  readonly rowWidths: readonly [number, number, number, number];
}

const KEY_GAP: number = gapForRing(2);
const ROWS: number = 4;

/** Shares of the diameter, so that the outer keys follow the edge of a round screen. */
const ROUND = { top: 0.125, bottom: 0.052, rows: [0.76, 0.92, 0.92, 0.59] } as const;
const SQUARE = { top: 30, side: 8 } as const;

const keypadShape = ({ width, height, isRound }: WatchShape): KeypadShape => {
  const top = isRound ? height * ROUND.top : SQUARE.top;
  const bottom = isRound ? height * ROUND.bottom : SQUARE.side;
  const keyHeight = (height - top - bottom - (ROWS - 1) * KEY_GAP) / ROWS;
  const [first, second, third, last] = ROUND.rows;
  const full = width - 2 * SQUARE.side;
  return {
    top,
    keyHeight,
    rowWidths: isRound
      ? [width * first, width * second, width * third, width * last]
      : [full, full, full, full],
  };
};

export { KEY_GAP, keypadShape, type KeypadShape };
