import { plainText } from '../base';

interface FoldedCommand<Item> {
  readonly item: Item;
  /** Its name without accents and capitals. */
  readonly name: string;
  readonly words: readonly string[];
}

interface Findable {
  readonly label: string;
  readonly keywords?: string;
}

/** Does the slow part of the search once for the whole list. */
const foldCommands = <Item extends Findable>(
  commands: readonly Item[],
): readonly FoldedCommand<Item>[] =>
  commands.map((item) => {
    const name = plainText(item.label);
    const words = plainText(`${item.label} ${item.keywords ?? ''}`);
    return { item, name, words: words.trim().split(/\s+/) };
  });

/**
 * Keeps what has every typed word at the start of one of its own words or keywords, so that "pr to"
 * finds "Print today". Those whose name starts with what was typed come first.
 */
const findCommands = <Item>(
  commands: readonly FoldedCommand<Item>[],
  query: string,
): readonly Item[] => {
  const typed = plainText(query.trim());
  const parts = typed.split(/\s+/);
  const found = commands.filter(({ words }) =>
    parts.every((part) => words.some((word) => word.startsWith(part))),
  );
  return [
    ...found.filter(({ name }) => name.startsWith(typed)),
    ...found.filter(({ name }) => !name.startsWith(typed)),
  ].map(({ item }) => item);
};

export { findCommands, foldCommands };
