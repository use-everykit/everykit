import { type FC } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Group, LeftToRight, SideScroll, Text, usePlaceStyle, useRoomForWords } from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';
import { Card } from './Card';

interface CodeBlockProps {
  /** Such as the name of the file. */
  readonly title: string;
  readonly code: string;
  /** Counted from 1. */
  readonly highlightLines?: readonly number[];
  readonly onCopy?: () => void;
}

const MONOSPACE: string = Platform.select({ ios: 'Menlo', macos: 'Menlo', default: 'monospace' });

const Lines: FC<Required<Pick<CodeBlockProps, 'code' | 'highlightLines'>>> = ({
  code,
  highlightLines,
}) => {
  const { colors, scheme } = useTheme();
  const place = usePlaceStyle();
  // Dark in both schemes, as a bright block would dazzle on a dark page.
  const isDark = scheme === 'dark';
  const text = isDark ? 'ink' : 'canvas';

  return (
    <SideScroll
      style={[place, { backgroundColor: isDark ? colors.surface : colors.ink }]}
      contentContainerStyle={styles.lines}
    >
      <View style={styles.widest}>
        {code.split('\n').map((line, index) => (
          <View key={index} style={styles.line}>
            {highlightLines.includes(index + 1) && (
              <>
                <View style={[styles.highlight, { backgroundColor: colors[text] }]} />
                <View
                  style={[
                    styles.edge,
                    { backgroundColor: isDark ? colors.primary : colors.accent },
                  ]}
                />
              </>
            )}
            <Text selectable color={text} style={styles.code}>
              {line === '' ? ' ' : line}
            </Text>
          </View>
        ))}
      </View>
    </SideScroll>
  );
};

const CodeBlock: FC<CodeBlockProps> = ({ title, code, highlightLines = [], onCopy }) => {
  const words = useRoomForWords(100);
  const labels = useLabels();

  return (
    <LeftToRight>
      <Group>
        <Card style={styles.header}>
          <Icon name="code" size={19} />
          <Text style={words}>{title}</Text>
          {onCopy !== undefined && (
            <Button size="small" variant="secondary" icon="copy" onPress={onCopy}>
              {labels.copy}
            </Button>
          )}
        </Card>
        <Lines code={code} highlightLines={highlightLines} />
      </Group>
    </LeftToRight>
  );
};

const styles = StyleSheet.create({
  header: {
    minHeight: 68,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'center',
    alignItems: 'center',
    rowGap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  lines: { minWidth: '100%', paddingVertical: 16 },
  widest: { flexGrow: 1 },
  line: { paddingHorizontal: 16 },
  highlight: { ...StyleSheet.absoluteFill, opacity: 0.18 },
  edge: { position: 'absolute', top: 0, bottom: 0, start: 0, width: 4 },
  code: { fontFamily: MONOSPACE, fontSize: 13.5, lineHeight: 23 },
});

export { CodeBlock, type CodeBlockProps };
