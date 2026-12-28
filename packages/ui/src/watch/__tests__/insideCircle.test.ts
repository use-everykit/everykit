import { drawCode, QUIET } from '../../places';
import { KEY_GAP, keypadShape } from '../keypadShape';
import { codeUnit } from '../ticketCode';
import { type WatchShape } from '../watchShape';

const DIAMETERS: readonly number[] = [192, 213, 225, 240];

const round = (diameter: number): WatchShape => ({
  width: diameter,
  height: diameter,
  isRound: true,
});

/** From the middle of the screen to the farthest point of a row whose ends are half circles. */
const reach = (rowWidth: number, keyHeight: number, fromMiddle: number): number =>
  Math.hypot(rowWidth / 2 - keyHeight / 2, fromMiddle) + keyHeight / 2;

describe('keypadShape', () => {
  it.each(DIAMETERS)('keeps every key on a round screen of %d', (diameter) => {
    const { top, keyHeight, rowWidths } = keypadShape(round(diameter));
    rowWidths.forEach((width, row) => {
      const middle = top + row * (keyHeight + KEY_GAP) + keyHeight / 2;
      expect(reach(width, keyHeight, middle - diameter / 2)).toBeLessThanOrEqual(diameter / 2);
    });
  });

  it('gives all rows the same width on a square screen', () => {
    const { rowWidths } = keypadShape({ width: 180, height: 180, isRound: false });
    expect(new Set(rowWidths).size).toBe(1);
  });
});

describe('codeUnit', () => {
  const matrix = Array.from({ length: 25 }, () => Array.from({ length: 25 }, () => true));

  it.each(DIAMETERS)('leaves the light edge of a code on a round screen of %d', (diameter) => {
    const code = { matrix };
    const unit = codeUnit(code, drawCode(code), round(diameter));
    const corner = Math.hypot((25 / 2 + QUIET.matrix) * unit, (25 / 2) * unit);
    expect(corner).toBeCloseTo(diameter / 2);
  });

  it('fits bars and their light edge across a square screen', () => {
    const code = { bars: [2, 1, 3, 1, 2] };
    const unit = codeUnit(code, drawCode(code), { width: 180, height: 180, isRound: false });
    expect(unit * (9 + 2 * QUIET.bars)).toBeCloseTo(180);
  });
});
