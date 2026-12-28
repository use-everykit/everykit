import { type FC } from 'react';
import { StyleSheet, Text as NativeText, View, type TextStyle } from 'react-native';

import { fontStyle, Text, useNumber } from '../base';
import { useScript, useTheme } from '../theme';
import { type TextBlock, type TextMark, type TextSpan } from './styledText';

interface RichTextProps {
  readonly value: readonly TextBlock[];
}

const lineOf = (marks: readonly TextMark[]): TextStyle['textDecorationLine'] => {
  const isUnderlined = marks.includes('underline');
  if (marks.includes('strike')) return isUnderlined ? 'underline line-through' : 'line-through';
  return isUnderlined ? 'underline' : 'none';
};

const numberOf = (blocks: readonly TextBlock[], index: number): number => {
  let first = index;
  while (blocks[first - 1]?.kind === 'number') first -= 1;
  return index - first + 1;
};

const Span: FC<TextSpan> = ({ text, marks = [] }) => {
  const { fonts } = useTheme();
  const { isJoined } = useScript();

  return (
    <NativeText
      style={[
        marks.includes('bold') && fontStyle(fonts, 'semibold'),
        marks.includes('italic') && !isJoined && styles.italic,
        { textDecorationLine: lineOf(marks) },
      ]}
    >
      {text}
    </NativeText>
  );
};

/** Shows what was written in a `RichTextField`. */
const RichText: FC<RichTextProps> = ({ value }) => {
  const number = useNumber();

  return (
    <View style={styles.blocks}>
      {value.map(({ kind = 'text', spans }, index) => {
        const isItem = kind === 'bullet' || kind === 'number';
        const line = spans.map((span, at) => <Span key={at} {...span} />);
        if (!isItem) {
          return (
            <Text key={index} variant={kind === 'heading' ? 'heading' : 'body'}>
              {line}
            </Text>
          );
        }
        return (
          <View key={index} style={styles.item}>
            <Text color="muted" style={styles.sign}>
              {kind === 'bullet' ? '•' : `${number(numberOf(value, index))}.`}
            </Text>
            <Text style={styles.text}>{line}</Text>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  blocks: { gap: 4 },
  item: { flexDirection: 'row', gap: 8 },
  sign: { minWidth: 18 },
  text: { flex: 1 },
  italic: { fontStyle: 'italic' },
});

export { RichText, type RichTextProps };
