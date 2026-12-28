import { edgeAt, watchRoom } from '../watchShape';

const CORNER: number = 24;

/** How far a corner of the last row is from the middle of the screen, at the end of scrolling. */
const cornerReach = (diameter: number): number => {
  const { side, end } = watchRoom({ width: diameter, height: diameter, isRound: true });
  const radius = diameter / 2;
  return Math.hypot(radius - side - CORNER, radius - end - CORNER) + CORNER;
};

describe('edgeAt', () => {
  it('comes in most at the top and not at all in the middle', () => {
    expect(edgeAt(200, 0)).toBe(100);
    expect(edgeAt(200, 20)).toBeCloseTo(40);
    expect(edgeAt(200, 100)).toBe(0);
    expect(edgeAt(200, 140)).toBe(0);
  });
});

describe('watchRoom', () => {
  it.each([192, 213, 225, 240])(
    'keeps the corners of the last row inside %i points',
    (diameter) => {
      expect(cornerReach(diameter)).toBeLessThanOrEqual(diameter / 2 + 0.5);
    },
  );

  it('leaves less room on a square screen', () => {
    const round = watchRoom({ width: 192, height: 192, isRound: true });
    const square = watchRoom({ width: 192, height: 192, isRound: false });
    expect(square.end).toBeLessThan(round.end);
  });
});
