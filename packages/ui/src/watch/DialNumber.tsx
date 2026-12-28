import { type FC } from 'react';
import { StyleSheet, type TextStyle } from 'react-native';

import { useScript } from '../theme';
import { WatchText, type WatchTextProps } from './WatchText';

const SIZE: number = 40;
const LINE_HEIGHT: number = 46;

/** The large number of a page. It is easy to read as it is, so it does not grow with the text. */
const DialNumber: FC<WatchTextProps> = ({ style, ...textProps }) => {
  const { minLineHeight } = useScript();
  const { fontSize = SIZE, lineHeight = LINE_HEIGHT }: TextStyle = StyleSheet.flatten(style) ?? {};
  // Arabic letters need a high line, but digits have nothing above or below them.
  const unused = Math.max(0, Math.ceil(fontSize * minLineHeight) - lineHeight);

  return (
    <WatchText
      variant="display"
      numberOfLines={1}
      maxFontSizeMultiplier={1}
      {...textProps}
      style={[styles.number, { marginVertical: -unused / 2 }, style]}
    />
  );
};

const styles = StyleSheet.create({
  number: {
    fontSize: SIZE,
    lineHeight: LINE_HEIGHT,
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
});

export { DialNumber };
