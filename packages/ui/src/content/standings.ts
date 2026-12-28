import { type Person } from './AvatarGroup';

interface Player extends Person {
  readonly id: string;
  readonly score: number;
}

interface RankedPlayer extends Player {
  readonly rank: number;
  /** How many points the player ahead has more. */
  readonly behind: number;
}

/**
 * The best `top` players, and the ones around `me`. They come in one group when they touch, and in
 * two when players between them are left out.
 */
const standings = (
  players: readonly Player[],
  me: string,
  top: number,
  around: number,
): readonly (readonly RankedPlayer[])[] => {
  const sorted = [...players].sort((one, other) => other.score - one.score);
  const mine = sorted.findIndex(({ id }) => id === me);
  const groups: RankedPlayer[][] = [];
  let shownBefore = -1;
  sorted.forEach((player, index) => {
    const isNearMe = mine !== -1 && Math.abs(index - mine) <= around;
    if (index >= top && !isNearMe) return;
    const ranked = {
      ...player,
      rank: index + 1,
      behind: (sorted[index - 1]?.score ?? player.score) - player.score,
    };
    const last = groups.at(-1);
    if (last !== undefined && shownBefore === index - 1) last.push(ranked);
    else groups.push([ranked]);
    shownBefore = index;
  });
  return groups;
};

export { standings, type Player, type RankedPlayer };
