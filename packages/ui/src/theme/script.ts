import { StyleSheet, type StyleProp, type TextStyle } from 'react-native';

import { useLocale } from './locale';
import { useTheme } from './ThemeProvider';

/** What the letters of a language need. */
interface Script {
  /** Letters that join, which space between them would pull apart. */
  readonly isJoined: boolean;
  /** The least height of a line, as a multiple of the text size. */
  readonly minLineHeight: number;
}

/** Arabic, and the languages that are written with its letters. */
const JOINED: RegExp = /^(ar|ckb|fa|ps|sd|ug|ur)\b/i;
/** From the hamza above an alef to the dots below a final yeh. */
const JOINED_LINE_HEIGHT: number = 1.5;

const scriptOf = (locale: string, minLineHeight?: number): Script => {
  const isJoined = JOINED.test(locale);
  return { isJoined, minLineHeight: minLineHeight ?? (isJoined ? JOINED_LINE_HEIGHT : 0) };
};

const useScript = (): Script => {
  const { fonts } = useTheme();
  return scriptOf(useLocale(), fonts?.minLineHeight);
};

/** Goes after the other styles of a text. Nothing where they already suit the script. */
const fitToScript = (
  style: StyleProp<TextStyle>,
  { isJoined, minLineHeight }: Script,
): TextStyle | undefined => {
  if (!isJoined && minLineHeight === 0) return undefined;
  const {
    fontSize = 0,
    lineHeight = 0,
    letterSpacing,
  }: TextStyle = StyleSheet.flatten(style) ?? {};
  return {
    lineHeight: Math.max(lineHeight, Math.ceil(fontSize * minLineHeight)),
    letterSpacing: isJoined ? 0 : letterSpacing,
  };
};

export { fitToScript, scriptOf, useScript, type Script };
