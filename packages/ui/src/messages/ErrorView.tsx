import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, IconButton } from '../actions';
import { Group, Text, usePlaceStyle } from '../base';
import { useLabels, useTheme } from '../theme';
import { Sign } from './Sign';

interface ErrorViewProps {
  readonly title: string;
  readonly text?: string;
  readonly onRetry: () => void;
  /** For the help desk to look up what happened. */
  readonly code?: string;
  /** Copies the code. */
  readonly onCopyCode?: () => void;
}

interface CodeProps {
  readonly children: string;
}

const Code: FC<CodeProps> = ({ children }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const place = usePlaceStyle();

  return (
    <View style={[styles.code, place, { backgroundColor: colors.ink }]}>
      <Text
        variant="heading"
        role="presentation"
        color="canvas"
        selectable
        aria-label={`${labels.errorCode}, ${children}`}
        style={styles.codeText}
      >
        {children}
      </Text>
    </View>
  );
};

/** In the place of something that did not load. */
const ErrorView: FC<ErrorViewProps> = ({ title, text, onRetry, code, onCopyCode }) => {
  const labels = useLabels();

  return (
    <View role="alert" style={styles.error}>
      <Sign icon="warn" tone="bad" centered />
      <View style={styles.words}>
        <Text variant="heading" style={styles.centered}>
          {title}
        </Text>
        {text !== undefined && <Text style={styles.centered}>{text}</Text>}
      </View>
      {code !== undefined && (
        <Group direction="row">
          <Code>{code}</Code>
          {onCopyCode !== undefined && (
            <IconButton icon="copy" label={labels.copy} onPress={onCopyCode} />
          )}
        </Group>
      )}
      <Button variant="secondary" onPress={onRetry}>
        {labels.tryAgain}
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  error: { alignItems: 'center', gap: 14, paddingHorizontal: 24, paddingVertical: 32 },
  words: { maxWidth: 320, gap: 4 },
  centered: { textAlign: 'center' },
  code: { flexShrink: 1, justifyContent: 'center', paddingHorizontal: 18, paddingVertical: 10 },
  codeText: { fontSize: 24, lineHeight: 30, letterSpacing: 1.4 },
});

export { ErrorView, type ErrorViewProps };
