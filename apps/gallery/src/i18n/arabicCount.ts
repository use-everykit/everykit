interface CountWords {
  readonly none: string;
  readonly one: string;
  readonly two: string;
  /** After 3 to 10: the plural. */
  readonly few: string;
  /** After 11 to 99: the singular with tanwin. */
  readonly many: string;
  /** After round hundreds, and after 101 and 102. */
  readonly hundreds: string;
}

const arabicCount = (count: number, words: CountWords): string => {
  if (count === 0) return words.none;
  if (count === 1) return words.one;
  if (count === 2) return words.two;
  const rest = count % 100;
  if (rest < 3) return `${count} ${words.hundreds}`;
  return `${count} ${rest <= 10 ? words.few : words.many}`;
};

export { arabicCount };
