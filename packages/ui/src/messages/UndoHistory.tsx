import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Group, Pressable, Text, usePlaceStyle, useStableHandler } from '../base';
import { useLabels, useTheme } from '../theme';

interface HistoryStep {
  readonly id: string;
  readonly label: string;
}

interface UndoHistoryProps {
  /** The newest first. The last one is how it all began, and cannot be undone. */
  readonly steps: readonly HistoryStep[];
  /** The step that shows now. The ones above it are undone. */
  readonly current: string;
  readonly onChange: (id: string) => void;
}

interface RowProps extends HistoryStep {
  readonly state: 'undone' | 'current' | 'done';
  readonly onPress: (id: string) => void;
}

const Row: FC<RowProps> = ({ id, label, state, onPress }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const place = usePlaceStyle();
  const isUndone = state === 'undone';
  const isCurrent = state === 'current';

  return (
    <Pressable
      role="button"
      aria-label={isUndone ? `${label}, ${labels.undone}` : label}
      aria-current={isCurrent}
      onPress={() => onPress(id)}
      style={({ pressed }) => [
        styles.row,
        place,
        isUndone
          ? { borderWidth: 1.5, borderColor: colors.line }
          : { backgroundColor: isCurrent ? colors.primary : colors.surface },
        pressed && styles.pressed,
      ]}
    >
      <Text
        color={isUndone ? 'muted' : isCurrent ? 'onPrimary' : 'ink'}
        style={[styles.label, isUndone && styles.struck]}
      >
        {label}
      </Text>
      {isCurrent && (
        <Text variant="small" color="onPrimary">
          {labels.now}
        </Text>
      )}
    </Pressable>
  );
};

const MemoRow = memo(Row);

const UndoHistory: FC<UndoHistoryProps> = ({ steps, current, onChange }) => {
  const labels = useLabels();
  const change = useStableHandler(onChange);
  const position = steps.findIndex(({ id }) => id === current);
  const older = steps[position + 1];
  const newer = steps[position - 1];

  return (
    <View style={styles.history}>
      <Group direction="row" equal>
        <Button
          icon="undo"
          variant="secondary"
          disabled={older === undefined}
          onPress={() => older !== undefined && onChange(older.id)}
        >
          {labels.undo}
        </Button>
        <Button
          trailingIcon="redo"
          variant="secondary"
          disabled={newer === undefined}
          onPress={() => newer !== undefined && onChange(newer.id)}
        >
          {labels.redo}
        </Button>
      </Group>
      <Group>
        {steps.map(({ id, label }, index) => (
          <MemoRow
            key={id}
            id={id}
            label={label}
            state={index < position ? 'undone' : index === position ? 'current' : 'done'}
            onPress={change}
          />
        ))}
      </Group>
    </View>
  );
};

const styles = StyleSheet.create({
  history: { gap: 12 },
  row: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  label: { flex: 1 },
  struck: { textDecorationLine: 'line-through' },
  pressed: { opacity: 0.75 },
});

export { UndoHistory, type HistoryStep, type UndoHistoryProps };
