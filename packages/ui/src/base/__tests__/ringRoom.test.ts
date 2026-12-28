import './asAppleTv';

import { gapForRing, RING } from '../focusRing';
import { PART_GAP } from '../place';

const OFFSET = 2;

describe('On a TV', () => {
  it('keeps the ring around a button away from the next one', () => {
    expect(PART_GAP).toBeGreaterThan(OFFSET + Number(RING.outlineWidth));
    expect(gapForRing(0)).toBe(PART_GAP);
  });

  it('leaves a wider gap as it is', () => {
    expect(gapForRing(12)).toBe(12);
  });
});
