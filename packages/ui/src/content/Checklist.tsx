import { memo, type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import {
  ALONE,
  CheckMark,
  Choice,
  Group,
  PlaceContext,
  RING_ROOM,
  Text,
  toggled,
  usePlaceStyle,
  useStableHandler,
} from '../base';
import { type IconName } from '../icons';
import { useTheme } from '../theme';

interface ChecklistItem<Value extends string> {
  readonly value: Value;
  readonly label: string;
  /** Something to do along the way, such as starting a timer. */
  readonly action?: {
    readonly label: string;
    readonly icon: IconName;
    readonly onPress: () => void;
  };
}

interface ChecklistProps<Value extends string> {
  readonly label: string;
  readonly items: readonly ChecklistItem<Value>[];
  /** The ones that are ticked off. */
  readonly value: readonly Value[];
  readonly onChange: (value: readonly Value[]) => void;
}

interface RowProps extends Pick<ChecklistItem<string>, 'label' | 'action'> {
  readonly index: number;
  readonly checked: boolean;
  readonly onToggle: (index: number) => void;
}

const Row: FC<RowProps> = ({ label, action, index, checked, onToggle }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <View style={[styles.row, place, { backgroundColor: colors.surface }]}>
      <Choice
        role="checkbox"
        label={label}
        checked={checked}
        onPress={() => onToggle(index)}
        style={styles.choice}
      >
        <CheckMark checked={checked} />
        <Text color={checked ? 'muted' : 'ink'} style={[styles.label, checked && styles.struck]}>
          {label}
        </Text>
      </Choice>
      {action !== undefined && (
        <PlaceContext value={ALONE}>
          <Button
            size="small"
            variant="secondary"
            icon={action.icon}
            onPress={action.onPress}
            style={styles.action}
          >
            {action.label}
          </Button>
        </PlaceContext>
      )}
    </View>
  );
};

const MemoRow = memo(Row);

const Checklist = <Value extends string>({
  label,
  items,
  value,
  onChange,
}: ChecklistProps<Value>): ReactElement => {
  const toggle = useStableHandler((index: number): void => {
    const item = items[index];
    if (item !== undefined) onChange(toggled(value, item.value));
  });

  return (
    <Group role="group" aria-label={label}>
      {items.map((item, index) => (
        <MemoRow
          key={item.value}
          label={item.label}
          {...(item.action !== undefined && { action: item.action })}
          index={index}
          checked={value.includes(item.value)}
          onToggle={toggle}
        />
      ))}
    </Group>
  );
};

const styles = StyleSheet.create({
  row: { gap: 8, paddingHorizontal: 16, paddingVertical: 9 },
  choice: { ...RING_ROOM, minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 13 },
  label: { flex: 1 },
  struck: { textDecorationLine: 'line-through' },
  action: { alignSelf: 'flex-start', marginStart: 40, marginBottom: 3 },
});

export { Checklist, type ChecklistItem, type ChecklistProps };
