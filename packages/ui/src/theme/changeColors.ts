import { contrast, isHex } from './color';
import { BLACK, WHITE, type ColorName, type Colors } from './colors';
import { defined } from './defined';

const READABLE: number = 4.5;

const canRead = (text: string, fill: string): boolean =>
  isHex(text) && contrast(text, fill) >= READABLE;

/**
 * Whoever changes a fill does not have to think of the text on it: when that can no longer be read,
 * another color of the theme takes its place, or else black or white. Text that is given stays.
 */
const changeColors = (colors: Colors, changes: Partial<Colors> = {}): Colors => {
  const changed: Colors = { ...colors, ...defined(changes) };

  const textOn = (fill: ColorName, text: ColorName): string => {
    const color = changed[fill];
    if (changes[fill] === undefined || changes[text] !== undefined || !isHex(color)) {
      return changed[text];
    }
    const choices = [changed[text], changed.ink, changed.canvas, WHITE, BLACK];
    return choices.find((choice) => canRead(choice, color)) ?? changed[text];
  };

  return {
    ...changed,
    onPrimary: textOn('primary', 'onPrimary'),
    onTint: textOn('tint', 'onTint'),
    onAccent: textOn('accent', 'onAccent'),
    onBad: textOn('bad', 'onBad'),
  };
};

export { changeColors };
