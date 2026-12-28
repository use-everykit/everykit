import { collator } from '../base';

interface LetterSection<Item> {
  readonly letter: string;
  readonly data: readonly Item[];
}

const OTHER: string = '#';

/** Sorts by name and groups by first letter, the way the language does. German puts Ö under O. */
const letterSections = <Item>(
  items: readonly Item[],
  nameOf: (item: Item) => string,
  locale: string,
): readonly LetterSection<Item>[] => {
  const order = collator(locale);
  const letters = collator(locale, { sensitivity: 'base' });
  const sections: { letter: string; data: Item[] }[] = [];

  for (const item of [...items].sort((a, b) => order.compare(nameOf(a), nameOf(b)))) {
    const first = Array.from(nameOf(item).trim())[0] ?? OTHER;
    const letter = /\p{L}/u.test(first) ? first.toLocaleUpperCase(locale) : OTHER;
    const last = sections.at(-1);
    if (last !== undefined && letters.compare(last.letter, letter) === 0) last.data.push(item);
    else sections.push({ letter, data: [item] });
  }
  return sections;
};

export { letterSections, type LetterSection };
