import { useContext, type FC } from 'react';
import { StyleSheet } from 'react-native';

import { Text, type TextProps } from '../base';
import { useFontScale, useScript } from '../theme';
import { FramedWatchContext } from './watchShape';

type WatchTextVariant = 'display' | 'title' | 'body' | 'small';

interface WatchTextProps extends Omit<TextProps, 'variant'> {
  readonly variant?: WatchTextVariant;
}

/** The largest text size on a watch. A phone, which can go further, draws a watch no larger. */
const LARGEST_SCALE: number = 1.24;

/**
 * Enlarging the text on Android does less for a large number than for a small one, so a line grows
 * less than the letters in it. The dots below Arabic letters would be cut off.
 */
const LINE_SPARE: number = 1.12;

/** Text in sizes for the wrist. */
const WatchText: FC<WatchTextProps> = ({ variant = 'body', weight, style, ...textProps }) => {
  const isFramed = useContext(FramedWatchContext) !== null;
  const { minLineHeight } = useScript();
  const isEnlarged = useFontScale() > 1;
  const { fontSize, lineHeight } = styles[variant];
  const isStrong = variant === 'title' || variant === 'display';

  return (
    <Text
      maxFontSizeMultiplier={isFramed ? LARGEST_SCALE : undefined}
      {...textProps}
      weight={weight ?? (isStrong ? 'semibold' : 'regular')}
      style={[
        styles[variant],
        isEnlarged && {
          lineHeight: Math.max(lineHeight, Math.ceil(fontSize * minLineHeight * LINE_SPARE)),
        },
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  display: { fontSize: 40, lineHeight: 44, letterSpacing: -1.6 },
  title: { fontSize: 19, lineHeight: 23, letterSpacing: -0.3 },
  body: { fontSize: 16, lineHeight: 20 },
  small: { fontSize: 14, lineHeight: 18 },
});

export { WatchText, type WatchTextProps, type WatchTextVariant };
