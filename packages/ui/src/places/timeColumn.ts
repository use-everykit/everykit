const CHARACTER_WIDTH: number = 10.6;

/** Wide enough for the longest of these times in semibold, so that a column of them lines up. */
const timeColumn = (times: readonly string[], fontScale: number): number =>
  Math.max(0, ...times.map((time) => time.length)) * CHARACTER_WIDTH * fontScale;

export { timeColumn };
