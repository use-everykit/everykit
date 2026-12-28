interface CountedNoun {
  /** With the word for one: `يوم واحد`. */
  readonly one: string;
  readonly two: string;
  /** After 3 to 10. */
  readonly few: string;
  /** After 11 to 99. */
  readonly many: string;
  /** After 100 and the like, and after a fraction. */
  readonly other: string;
}

/** The form that goes with a number. It follows the last two digits: 103 counts like 3. */
const nounFor = (count: number, { few, many, other }: CountedNoun): string => {
  const rest = count % 100;
  if (!Number.isInteger(count) || rest < 3) return other;
  return rest <= 10 ? few : many;
};

/** `shown` is the number as it has to look, for one that is formatted already. */
const arabicCount = (count: number, noun: CountedNoun, shown: string = String(count)): string => {
  if (count === 1) return noun.one;
  if (count === 2) return noun.two;
  return `${shown} ${nounFor(count, noun)}`;
};

export { arabicCount, type CountedNoun };
