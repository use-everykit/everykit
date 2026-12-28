interface BillDish {
  readonly id: string;
  readonly name: string;
  readonly price: number;
}

/** Who had each dish: the ids of the people for the id of a dish. */
type WhoHadWhat = Readonly<Record<string, readonly string[]>>;

interface BillShares {
  /** What each person pays, in the order of `people`. */
  readonly owed: readonly number[];
  /** For the dishes that nobody had. */
  readonly unclaimed: number;
}

interface Share {
  readonly whole: number;
  /** What is left of a cent after rounding down. */
  readonly rest: number;
}

/** Sums of thirds end just below or above a whole number. */
const NOISE: number = 1e-6;

const roundDown = (cents: number): Share => {
  const whole = Math.floor(cents + NOISE);
  return { whole, rest: cents - whole };
};

/**
 * Shares every dish between the people who had it, and always adds up to the bill. Nobody pays a
 * cent more than their exact share: the cents that remain go to those who lost most in rounding.
 * `places` is the number of decimals of the currency.
 */
const splitBill = (
  dishes: readonly BillDish[],
  whoHadWhat: WhoHadWhat,
  people: readonly string[],
  places: number,
): BillShares => {
  const scale = 10 ** places;
  const exact = new Map<string, number>(people.map((person) => [person, 0]));
  let claimed = 0;
  let unclaimed = 0;

  for (const { id, price } of dishes) {
    const cents = Math.round(price * scale);
    const eaters = (whoHadWhat[id] ?? []).filter((person) => exact.has(person));
    if (eaters.length === 0) unclaimed += cents;
    else claimed += cents;
    for (const person of eaters) {
      exact.set(person, (exact.get(person) ?? 0) + cents / eaters.length);
    }
  }

  const shares = people.map((person) => roundDown(exact.get(person) ?? 0));
  const missing = claimed - shares.reduce((sum, { whole }) => sum + whole, 0);
  const extraCentPayers = new Set(
    shares
      .map(({ rest }, index) => ({ rest, index }))
      .sort((one, other) =>
        Math.abs(other.rest - one.rest) < NOISE ? one.index - other.index : other.rest - one.rest,
      )
      .slice(0, missing)
      .map(({ index }) => index),
  );

  return {
    owed: shares.map(({ whole }, index) => (whole + (extraCentPayers.has(index) ? 1 : 0)) / scale),
    unclaimed: unclaimed / scale,
  };
};

export { splitBill, type BillDish, type BillShares, type WhoHadWhat };
