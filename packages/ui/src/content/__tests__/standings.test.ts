import { standings, type Player } from '../standings';

const PLAYERS: readonly Player[] = [50, 90, 70, 30, 60, 80, 40].map((score) => ({
  id: String(score),
  name: `Player ${score}`,
  score,
}));

const ranks = (me: string): readonly (readonly number[])[] =>
  standings(PLAYERS, me, 3, 1).map((group) => group.map(({ rank }) => rank));

describe('standings', () => {
  it('leaves out the players between the best and me', () => {
    expect(ranks('40')).toEqual([
      [1, 2, 3],
      [5, 6, 7],
    ]);
  });

  it('keeps one group when I am close to the best', () => {
    expect(ranks('60')).toEqual([[1, 2, 3, 4, 5]]);
    expect(ranks('90')).toEqual([[1, 2, 3]]);
  });

  it('shows only the best to someone who has not played', () => {
    expect(ranks('nobody')).toEqual([[1, 2, 3]]);
  });

  it('counts the points to the player ahead', () => {
    const [group] = standings(PLAYERS, '70', 3, 1);
    expect(group?.map(({ behind }) => behind)).toEqual([0, 10, 10, 10]);
  });
});
