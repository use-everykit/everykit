import { breathAt, breathLength } from '../breathing';

const CALM = { in: 4, hold: 2, out: 6 } as const;

describe('breathAt', () => {
  it('goes through a breath second by second', () => {
    const seconds = Array.from({ length: breathLength(CALM) }, (_, second) => second);
    expect(seconds.map((second) => breathAt(CALM, second).step)).toEqual([
      ...['in', 'in', 'in', 'in'],
      ...['hold', 'hold'],
      ...['out', 'out', 'out', 'out', 'out', 'out'],
    ]);
    expect(seconds.map((second) => breathAt(CALM, second).left)).toEqual([
      4, 3, 2, 1, 2, 1, 6, 5, 4, 3, 2, 1,
    ]);
  });

  it('is full after breathing in and empty after breathing out', () => {
    expect(breathAt(CALM, 3).filled).toBe(1);
    expect(breathAt(CALM, 5).filled).toBe(1);
    expect(breathAt(CALM, 11).filled).toBe(0);
  });

  it('starts the next breath right away without a hold', () => {
    expect(breathAt({ in: 5, out: 5 }, 5)).toMatchObject({ step: 'out', left: 5, round: 1 });
    expect(breathAt({ in: 5, out: 5 }, 10)).toMatchObject({ step: 'in', left: 5, round: 2 });
  });
});
