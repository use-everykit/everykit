import { memo, type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import {
  CheckMark,
  Choice,
  Group,
  Text,
  toggled,
  usePlaceStyle,
  useStableHandler,
  type Option,
} from '../base';
import { useLabels, useTheme, type ColorName } from '../theme';

interface StoredThing<Value extends string> extends Option<Value> {
  readonly detail?: string;
  readonly size: number;
}

interface StorageFullProps<Value extends string> {
  readonly title: string;
  /** What can go, with the largest first. */
  readonly items: readonly StoredThing<Value>[];
  /** Everything that is stored, with the things that cannot go. */
  readonly used: number;
  readonly free: number;
  /** Adds the unit, as in "9 GB". */
  readonly format: (size: number) => string;
  /** What is chosen to go. */
  readonly value: readonly Value[];
  readonly onChange: (value: readonly Value[]) => void;
  readonly onFree: () => void;
}

interface RowProps {
  readonly label: string;
  /** The size, and what else there is to say. */
  readonly detail: string;
  readonly index: number;
  readonly checked: boolean;
  readonly onToggle: (index: number) => void;
}

const PARTS: readonly ColorName[] = ['primary', 'accent', 'line'];

const Row: FC<RowProps> = ({ label, detail, index, checked, onToggle }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();
  const color = checked ? 'onTint' : 'ink';

  return (
    <Choice
      role="checkbox"
      label={`${label}, ${detail}`}
      checked={checked}
      onPress={() => onToggle(index)}
      style={[styles.row, place, { backgroundColor: checked ? colors.tint : colors.surface }]}
    >
      <CheckMark checked={checked} />
      <View style={styles.text}>
        <Text color={color}>{label}</Text>
        <Text variant="small" color={checked ? 'onTint' : 'muted'}>
          {detail}
        </Text>
      </View>
    </Choice>
  );
};

const MemoRow = memo(Row);

const StorageFull = <Value extends string>({
  title,
  items,
  used,
  free,
  format,
  value,
  onChange,
  onFree,
}: StorageFullProps<Value>): ReactElement => {
  const { colors } = useTheme();
  const labels = useLabels();
  const sizeOf = (some: readonly StoredThing<Value>[]): number =>
    some.reduce((sum, { size }) => sum + size, 0);
  const toggle = useStableHandler((index: number): void => {
    const item = items[index];
    if (item !== undefined) onChange(toggled(value, item.value));
  });
  const chosen = sizeOf(items.filter((item) => value.includes(item.value)));

  return (
    <View style={styles.storage}>
      <View style={styles.header}>
        <Text variant="title" style={styles.title}>
          {title}
        </Text>
        <Text variant="small" color="muted">
          {labels.spaceLeft(format(free))}
        </Text>
      </View>
      <View aria-hidden style={styles.bar}>
        {items.map((item, index) => (
          <View
            key={item.value}
            style={{
              flex: item.size,
              backgroundColor: colors[PARTS[index % PARTS.length] ?? 'primary'],
            }}
          />
        ))}
        <View style={{ flex: used - sizeOf(items) + free, backgroundColor: colors.tint }} />
      </View>
      <Group role="group" aria-label={title}>
        {items.map((item, index) => (
          <MemoRow
            key={item.value}
            label={item.label}
            detail={
              item.detail === undefined
                ? format(item.size)
                : labels.joined([format(item.size), item.detail])
            }
            index={index}
            checked={value.includes(item.value)}
            onToggle={toggle}
          />
        ))}
      </Group>
      <Button disabled={chosen === 0} onPress={onFree}>
        {labels.freeUp(format(chosen))}
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  storage: { gap: 14 },
  header: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    columnGap: 12,
  },
  title: { flexShrink: 1 },
  bar: { height: 30, flexDirection: 'row', gap: 2, overflow: 'hidden', borderRadius: 10 },
  row: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  text: { flex: 1 },
});

export { StorageFull, type StorageFullProps, type StoredThing };
