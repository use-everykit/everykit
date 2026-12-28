/** Adds what is missing, and leaves out what is there. */
const toggled = <Item extends string>(items: readonly Item[], item: Item): readonly Item[] =>
  items.includes(item) ? items.filter((other) => other !== item) : [...items, item];

export { toggled };
