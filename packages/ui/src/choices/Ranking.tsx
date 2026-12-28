import { memo, useState, type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { IconButton } from '../actions';
import { Group, PanelRow, Text, useStableHandler, type Option } from '../base';
import { useLabels, useTheme } from '../theme';

interface RankingProps<Value extends string> {
  readonly label: string;
  /** The best one first. */
  readonly items: readonly Option<Value>[];
  readonly onChange: (items: readonly Option<Value>[]) => void;
}

interface RankedRowProps {
  readonly label: string;
  readonly index: number;
  readonly isLast: boolean;
  readonly onMove: (from: number, to: number) => void;
}

const RankedRow: FC<RankedRowProps> = ({ label, index, isLast, onMove }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const isFirst = index === 0;
  const variant = isFirst ? 'heading' : 'body';
  const color = isFirst ? 'onAccent' : 'ink';

  return (
    <PanelRow
      role="listitem"
      style={[styles.row, isFirst && [styles.first, { backgroundColor: colors.accent }]]}
    >
      <Text variant={variant} weight="semibold" color={color} role="none">
        {index + 1}
      </Text>
      <Text variant={variant} color={color} role="none" style={styles.name}>
        {label}
      </Text>
      <Group direction="row">
        <IconButton
          icon="up"
          label={labels.moveUp(label)}
          size="small"
          variant="plain"
          disabled={isFirst}
          onPress={() => onMove(index, index - 1)}
          style={[styles.move, { backgroundColor: colors.canvas }]}
        />
        <IconButton
          icon="down"
          label={labels.moveDown(label)}
          size="small"
          variant="plain"
          disabled={isLast}
          onPress={() => onMove(index, index + 1)}
          style={[styles.move, { backgroundColor: colors.canvas }]}
        />
      </Group>
    </PanelRow>
  );
};

const MemoRankedRow = memo(RankedRow);

const Ranking = <Value extends string>({
  label,
  items,
  onChange,
}: RankingProps<Value>): ReactElement => {
  const labels = useLabels();
  const [lastMove, setLastMove] = useState<string>('');

  const move = useStableHandler((from: number, to: number): void => {
    const item = items[from];
    if (item === undefined) return;
    const others = items.filter((_, index) => index !== from);
    onChange([...others.slice(0, to), item, ...others.slice(to)]);
    setLastMove(labels.nowNumber(item.label, to + 1));
  });

  return (
    <View style={styles.ranking}>
      <Group role="list" aria-label={label}>
        {items.map((item, index) => (
          <MemoRankedRow
            key={item.value}
            label={item.label}
            index={index}
            isLast={index === items.length - 1}
            onMove={move}
          />
        ))}
      </Group>
      <Text variant="small" color="muted" role="status">
        {lastMove}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  ranking: { gap: 8 },
  row: { paddingEnd: 8 },
  first: { minHeight: 84 },
  name: { flexGrow: 1, flexShrink: 1, flexBasis: 76 },
  move: { minWidth: 44, minHeight: 44 },
});

export { Ranking, type RankingProps };
