import { type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, Text, useNumber } from '../base';
import { Card, Tag } from '../content';
import { useLabels } from '../theme';
import { BoardCard, type BoardMove, type BoardTask } from './BoardCard';

interface BoardColumnProps<Column extends string> {
  readonly title: string;
  readonly cards: readonly BoardTask[];
  /** How many cards fit before the column counts as full. */
  readonly limit?: number;
  /** Where a card can go. A single one gets a button of its own, more of them a menu. */
  readonly moves: readonly BoardMove<Column>[];
  readonly onMove: (card: string, to: Column) => void;
  /** Shown when there are no cards. */
  readonly empty: string;
}

const BoardColumn = <Column extends string>({
  title,
  cards,
  limit,
  moves,
  onMove,
  empty,
}: BoardColumnProps<Column>): ReactElement => {
  const labels = useLabels();
  const number = useNumber();
  const count = cards.length;
  const isFull = limit !== undefined && count >= limit;

  const countText = (): string => {
    if (limit === undefined) return number(count);
    return isFull ? labels.columnFull(count, limit) : labels.outOf(count, limit);
  };

  return (
    <Group role="group" aria-label={title}>
      <Card style={styles.header}>
        <Text variant="heading" style={styles.title}>
          {title}
        </Text>
        <View role="status">
          <Tag tone={isFull ? 'warn' : 'neutral'}>{countText()}</Tag>
        </View>
      </Card>
      {cards.map((card) => (
        <BoardCard key={card.id} card={card} moves={moves} onMove={onMove} />
      ))}
      {count === 0 && (
        <Card style={styles.empty}>
          <Text>{empty}</Text>
        </Card>
      )}
    </Group>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  title: { flexGrow: 1, flexShrink: 1 },
  empty: { paddingHorizontal: 16, paddingVertical: 14 },
});

export { BoardColumn, type BoardColumnProps };
