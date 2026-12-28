import { useState } from 'react';
import { type ViewProps } from 'react-native';

interface ColumnText {
  /** For `maxFontSizeMultiplier`. */
  readonly largestScale: number;
  /** Whether the names do not even fit at the default text size. */
  readonly isTight: boolean;
  /** Goes on the view around all the columns. */
  readonly onLayout: NonNullable<ViewProps['onLayout']>;
}

/** The width of a letter compared to the font size, on the wide side. */
const LETTER_WIDTH: number = 0.88;
/** The same for most names, which are not all wide letters. */
const USUAL_LETTER_WIDTH: number = 0.75;

const longestOf = (names: readonly string[]): number =>
  Math.max(1, ...names.map((name) => name.length));

const isTooTight = (columnWidth: number, names: readonly string[], fontSize: number): boolean =>
  columnWidth > 0 && columnWidth < longestOf(names) * fontSize * USUAL_LETTER_WIDTH;

const scaleThatFits = (
  columnWidth: number,
  names: readonly string[],
  fontSize: number,
  most: number,
): number =>
  Math.min(most, Math.max(1, columnWidth / (longestOf(names) * fontSize * LETTER_WIDTH)));

/** Lets the short names of narrow columns grow with the text size until a word would break. */
const useColumnText = (names: readonly string[], fontSize: number, most: number): ColumnText => {
  const [width, setWidth] = useState<number>(0);
  return {
    isTight: isTooTight(width / names.length, names, fontSize),
    largestScale: scaleThatFits(width / names.length, names, fontSize, most),
    onLayout: ({ nativeEvent }) => setWidth(nativeEvent.layout.width),
  };
};

export { isTooTight, scaleThatFits, useColumnText, type ColumnText };
