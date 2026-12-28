import { BODY, BODY_WIDTH, pressSpot, type Pains, type PlacedPart } from '../bodyShape';

const find = (view: 'front' | 'back', spot: string): PlacedPart => {
  const part = BODY[view].find((other) => other.spot === spot);
  if (part === undefined) throw new Error(`No ${spot}`);
  return part;
};

describe('BODY', () => {
  it('shows the left hand on the right from the front, and on the left from behind', () => {
    expect(find('front', 'front-left-hand').frame.left).toBe(BODY_WIDTH - 40);
    expect(find('back', 'back-left-hand').frame.left).toBe(0);
  });
});

describe('pressSpot', () => {
  it('goes from a bit to a lot to nothing and leaves other spots alone', () => {
    const start: Pains = { 'back-head': 'mild' };
    const once = pressSpot(start, 'front-left-knee');
    expect(once).toEqual({ 'back-head': 'mild', 'front-left-knee': 'mild' });
    const twice = pressSpot(once, 'front-left-knee');
    expect(twice['front-left-knee']).toBe('strong');
    expect(pressSpot(twice, 'front-left-knee')).toEqual(start);
  });
});
