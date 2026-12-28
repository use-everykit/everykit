import { type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Menu } from '../actions';
import { Text, type Option } from '../base';
import { Avatar, Card, type Person } from '../content';
import { Icon } from '../icons';
import { useLabels } from '../theme';

interface BoardTask {
  readonly id: string;
  readonly title: string;
  readonly person?: Person;
  /** Such as "Thursday". */
  readonly due?: string;
}

type BoardMove<Column extends string> = Option<Column>;

interface BoardCardProps<Column extends string> {
  readonly card: BoardTask;
  readonly moves: readonly BoardMove<Column>[];
  readonly onMove: (card: string, to: Column) => void;
}

const BoardCard = <Column extends string>({
  card,
  moves,
  onMove,
}: BoardCardProps<Column>): ReactElement => {
  const labels = useLabels();
  const { id, title, person, due } = card;
  const [only, ...others] = moves;

  return (
    <Card style={styles.card}>
      <Text weight="semibold">{title}</Text>
      <View style={styles.row}>
        <View style={styles.facts}>
          {person !== undefined && (
            <View style={styles.fact}>
              <Avatar {...person} size="small" />
              <Text style={styles.text}>{person.name}</Text>
            </View>
          )}
          {due !== undefined && (
            <View style={styles.fact}>
              <Icon name="calendar" size={19} />
              <Text style={styles.text}>{due}</Text>
            </View>
          )}
        </View>
        {only !== undefined && others.length === 0 && (
          <Button
            size="small"
            variant="secondary"
            aria-label={`${title}: ${only.label}`}
            onPress={() => onMove(id, only.value)}
            {...(only.icon !== undefined && { icon: only.icon })}
          >
            {only.label}
          </Button>
        )}
        {others.length > 0 && (
          <Menu
            label={labels.moveItem(title)}
            items={moves.map(({ value, ...item }) => ({
              ...item,
              onPress: () => onMove(id, value),
            }))}
          >
            {(trigger) => (
              <Button
                {...trigger}
                size="small"
                variant="secondary"
                trailingIcon="down"
                aria-label={labels.moveItem(title)}
              >
                {labels.move}
              </Button>
            )}
          </Menu>
        )}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: { gap: 8, paddingHorizontal: 16, paddingVertical: 14 },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: 10,
    rowGap: 10,
  },
  facts: { flexGrow: 1, flexShrink: 1, gap: 8 },
  fact: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  text: { flexShrink: 1 },
});

export { BoardCard, type BoardMove, type BoardTask };
