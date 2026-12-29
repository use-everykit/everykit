import { type FC, type ReactElement } from 'react';
import { Platform, StyleSheet, View, type TextProps } from 'react-native';

import { BUTTON_GAP, gapForRing, Text } from '../base';
import { useFontScale } from '../theme';
import { directionOf, wordClusters, type Word } from './wordClusters';

interface FlowingTextProps {
  /** Text with controls between the words. */
  readonly pieces: readonly (string | ReactElement)[];
}

const SPACE: number = 6;

/** A screen reader on a phone would stop at every word, so the first one stands for them all. */
const spokenAs = ({ phrase }: Word): TextProps => {
  if (Platform.OS === 'web') return {};
  return phrase === undefined ? { 'aria-hidden': true } : { 'aria-label': phrase };
};

/** Wraps like text does. A control inside a real text could not have corners or a touch area. */
const FlowingText: FC<FlowingTextProps> = ({ pieces }) => {
  const space = { marginEnd: SPACE * useFontScale() };
  const direction = directionOf(pieces.filter((piece) => typeof piece === 'string').join(' '));
  // The style does not turn margins and corners around on the web, the attribute does.
  const isWeb = Platform.OS === 'web';

  return (
    <View
      {...(isWeb && direction !== undefined && { dir: direction })}
      style={[styles.lines, !isWeb && direction !== undefined && { direction }]}
    >
      {wordClusters(pieces).map(({ parts, hasSpace }, index) => (
        <View key={index} style={[styles.cluster, hasSpace && space]}>
          {parts.map((part, at) =>
            'control' in part ? (
              <View key={at} style={styles.control}>
                {part.control}
              </View>
            ) : (
              <Text key={at} {...spokenAs(part)} style={styles.word}>
                {part.text}
              </Text>
            ),
          )}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  lines: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' },
  cluster: { maxWidth: '100%', flexDirection: 'row', alignItems: 'center' },
  control: { flexShrink: 1, marginHorizontal: gapForRing(0), marginVertical: BUTTON_GAP / 2 },
  word: { flexShrink: 1, fontSize: 21, lineHeight: 32, letterSpacing: -0.3 },
});

export { FlowingText, type FlowingTextProps };
