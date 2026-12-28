import { QUIET, type CodeDrawing, type ScanCode } from '../places';
import { type WatchShape } from './watchShape';

/** A share of the height of the screen. */
const BAR_HEIGHT: number = 0.36;

/** The width of the smallest square or bar, with all its light edge on the screen. */
const codeUnit = (code: ScanCode, { columns, rows }: CodeDrawing, shape: WatchShape): number => {
  const { width, height, isRound } = shape;
  const isMatrix = 'matrix' in code;
  const quiet = isMatrix ? QUIET.matrix : QUIET.bars;
  if (!isRound) {
    const across = width / (columns + 2 * quiet);
    return isMatrix ? Math.min(across, height / (rows + 2 * quiet)) : across;
  }
  const radius = width / 2;
  const toSide = columns / 2 + quiet;
  return isMatrix
    ? radius / Math.hypot(toSide, rows / 2)
    : Math.sqrt(radius ** 2 - ((height * BAR_HEIGHT) / 2) ** 2) / toSide;
};

export { BAR_HEIGHT, codeUnit };
