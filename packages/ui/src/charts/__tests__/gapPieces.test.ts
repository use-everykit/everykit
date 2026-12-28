import { gapPieces } from '../gapPieces';

describe('gapPieces', () => {
  it('cuts a piece where the lines cross', () => {
    const pieces = gapPieces([0, 10], [2, 4]);
    expect(pieces.map(({ over }) => over)).toEqual([true, false]);
    // Two over at the start and six under at the end, so they meet after a quarter.
    expect(pieces[0]?.corners[1]).toEqual([0.25, 2.5]);
    expect(pieces[0]?.corners[2]).toEqual([0.25, 2.5]);
    expect(pieces[1]?.corners[0]).toEqual([0.25, 2.5]);
  });

  it('keeps one piece when the lines only touch', () => {
    expect(gapPieces([0, 10], [0, 12]).map(({ over }) => over)).toEqual([true]);
    expect(gapPieces([0, 10], [0, 8]).map(({ over }) => over)).toEqual([false]);
  });

  it('leaves out what went to plan', () => {
    expect(gapPieces([0, 10, 20], [0, 10, 25])).toHaveLength(1);
  });

  it('stops where the real numbers stop', () => {
    const pieces = gapPieces([0, 10, 20, 30], [1, 12]);
    expect(pieces).toHaveLength(1);
    expect(pieces[0]?.corners[1]?.[0]).toBe(1);
  });
});
