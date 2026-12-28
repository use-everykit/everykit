import { moveShare, type Share } from '../moveShare';

type Key = 'rent' | 'food' | 'fun';

const shares = (rent: number, food: number, fun: number): readonly Share<Key>[] => [
  { value: 'rent', label: 'Rent', amount: rent, color: 'primary' },
  { value: 'food', label: 'Food', amount: food, color: 'accent' },
  { value: 'fun', label: 'Fun', amount: fun, color: 'good' },
];

const amounts = (result: readonly Share<Key>[]): readonly number[] =>
  result.map(({ amount }) => amount);

describe('moveShare', () => {
  it('takes from the others by their size', () => {
    expect(amounts(moveShare(shares(40, 40, 20), 'rent', 70))).toEqual([70, 20, 10]);
  });

  it('always adds up to the same', () => {
    for (let wanted = 0; wanted <= 100; wanted += 1) {
      const sum = amounts(moveShare(shares(34, 33, 33), 'food', wanted)).reduce((a, b) => a + b, 0);
      expect(sum).toBe(100);
    }
  });

  it('gives back evenly when the others are empty', () => {
    expect(amounts(moveShare(shares(100, 0, 0), 'rent', 60))).toEqual([60, 20, 20]);
  });

  it('leaves locked shares alone', () => {
    const [rent, food, fun] = shares(40, 40, 20);
    if (rent === undefined || food === undefined || fun === undefined) throw new Error('No shares');
    const locked = [rent, { ...food, locked: true }, fun];
    expect(amounts(moveShare(locked, 'rent', 90))).toEqual([60, 40, 0]);
    expect(
      moveShare([rent, { ...food, locked: true }, { ...fun, locked: true }], 'rent', 10),
    ).toEqual([rent, { ...food, locked: true }, { ...fun, locked: true }]);
  });
});
