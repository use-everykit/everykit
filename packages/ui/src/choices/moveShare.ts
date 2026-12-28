import { type ColorName } from '../theme';

interface Share<Key extends string> {
  readonly value: Key;
  readonly label: string;
  readonly amount: number;
  readonly color: ColorName;
  /** Keeps its amount while the others change. */
  readonly locked?: boolean;
}

/** Rounds down, then gives what is missing to the ones that lost the most. */
const roundTogether = (exact: readonly number[], total: number): readonly number[] => {
  const whole = exact.map(Math.floor);
  const missing = total - whole.reduce((sum, amount) => sum + amount, 0);
  const byLoss = exact
    .map((amount, index) => ({ index, loss: amount - Math.floor(amount) }))
    .sort((one, other) => other.loss - one.loss)
    .slice(0, missing)
    .map(({ index }) => index);
  return whole.map((amount, index) => (byLoss.includes(index) ? amount + 1 : amount));
};

/** Sets one share and spreads the difference over the unlocked ones by their size. */
const moveShare = <Key extends string>(
  shares: readonly Share<Key>[],
  key: Key,
  wanted: number,
): readonly Share<Key>[] => {
  const others = shares.filter((share) => share.value !== key && share.locked !== true);
  const moved = shares.find((share) => share.value === key);
  if (moved === undefined || others.length === 0) return shares;

  const before = others.reduce((sum, { amount }) => sum + amount, 0);
  const pool = before + moved.amount;
  const next = Math.min(pool, Math.max(0, Math.round(wanted)));
  const rest = pool - next;
  const amounts = roundTogether(
    others.map(({ amount }) => (before === 0 ? rest / others.length : (amount / before) * rest)),
    rest,
  );
  return shares.map((share) => {
    if (share.value === key) return { ...share, amount: next };
    const index = others.indexOf(share);
    return { ...share, amount: amounts[index] ?? share.amount };
  });
};

export { moveShare, type Share };
