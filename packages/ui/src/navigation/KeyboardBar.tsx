import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, IconButton } from '../actions';
import { gapForRing, Text } from '../base';
import { useLabels, useTheme } from '../theme';

interface KeyboardBarProps {
  /** The names of the fields, from top to bottom. */
  readonly fields: readonly string[];
  /** The one that has the focus, counted from zero. */
  readonly index: number;
  /** Moves the focus to another field. */
  readonly onChange: (index: number) => void;
  readonly onDone: () => void;
}

/** Sits on top of the keyboard and walks through the fields of a form. */
const KeyboardBar: FC<KeyboardBarProps> = ({ fields, index, onChange, onDone }) => {
  const { colors } = useTheme();
  const labels = useLabels();

  return (
    <View role="toolbar" style={[styles.bar, { backgroundColor: colors.tint }]}>
      <IconButton
        icon="up"
        label={labels.fieldBefore}
        variant="plain"
        size="small"
        disabled={index <= 0}
        onPress={() => onChange(index - 1)}
        style={styles.button}
      />
      <IconButton
        icon="down"
        label={labels.fieldAfter}
        variant="plain"
        size="small"
        disabled={index >= fields.length - 1}
        onPress={() => onChange(index + 1)}
        style={styles.button}
      />
      <Text variant="small" color="onTint" aria-live="polite" style={styles.field}>
        {labels.joined([fields[index] ?? '', labels.outOf(index + 1, fields.length)])}
      </Text>
      <Button variant="plain" size="small" onPress={onDone} style={styles.button}>
        {labels.done}
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  bar: {
    minHeight: 52,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'center',
    alignItems: 'center',
    gap: gapForRing(2),
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  button: { minWidth: 44, minHeight: 44 },
  field: { flexGrow: 1, flexShrink: 1, flexBasis: 80, paddingHorizontal: 8 },
});

export { KeyboardBar, type KeyboardBarProps };
