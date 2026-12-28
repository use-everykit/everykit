import { memo, type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, Text, toggled, usePlaceStyle, useStableHandler } from '../base';
import { Icon } from '../icons';
import { useTheme } from '../theme';
import { Tappable } from './Tappable';

interface FoldOutItem<Value extends string> {
  readonly value: Value;
  readonly title: string;
  readonly text: string;
}

interface FoldOutProps<Value extends string> {
  readonly items: readonly FoldOutItem<Value>[];
  /** The ones that are open. */
  readonly value: readonly Value[];
  readonly onChange: (value: readonly Value[]) => void;
}

interface RowProps {
  readonly title: string;
  readonly index: number;
  readonly open: boolean;
  readonly onToggle: (index: number) => void;
}

const Row: FC<RowProps> = ({ title, index, open, onToggle }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <Tappable
      expanded={open}
      onPress={() => onToggle(index)}
      style={[styles.row, place, { backgroundColor: colors.surface }]}
    >
      <Text style={styles.title}>{title}</Text>
      <Icon name={open ? 'up' : 'down'} size={19} />
    </Tappable>
  );
};

const MemoRow = memo(Row);

const Answer: FC<{ readonly children: string }> = ({ children }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <View style={[styles.answer, place, { backgroundColor: colors.surface }]}>
      <Text>{children}</Text>
    </View>
  );
};

const MemoAnswer = memo(Answer);

const FoldOut = <Value extends string>({
  items,
  value,
  onChange,
}: FoldOutProps<Value>): ReactElement => {
  const toggle = useStableHandler((index: number): void => {
    const item = items[index];
    if (item !== undefined) onChange(toggled(value, item.value));
  });

  return (
    <Group>
      {items.map((item, index) => {
        const open = value.includes(item.value);
        return (
          <Group key={item.value}>
            <MemoRow title={item.title} index={index} open={open} onToggle={toggle} />
            {open && <MemoAnswer>{item.text}</MemoAnswer>}
          </Group>
        );
      })}
    </Group>
  );
};

const styles = StyleSheet.create({
  row: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  title: { flex: 1 },
  answer: { paddingHorizontal: 16, paddingVertical: 14 },
});

export { FoldOut, type FoldOutItem, type FoldOutProps };
