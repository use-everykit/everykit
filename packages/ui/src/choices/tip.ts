interface Tip {
  readonly tip: number;
  readonly total: number;
}

const toCents = (amount: number): number => Math.round(amount * 100);

/** `share` is a part of the bill, such as 0.1. Rounding up gives the rest to the tip. */
const tipOn = (bill: number, share: number, isRoundedUp: boolean): Tip => {
  const exact = toCents(bill) + toCents(bill * share);
  const total = isRoundedUp ? Math.ceil(exact / 100) * 100 : exact;
  return { tip: (total - toCents(bill)) / 100, total: total / 100 };
};

export { tipOn, type Tip };
