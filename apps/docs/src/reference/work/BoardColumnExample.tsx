import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { BoardColumn, type BoardTask } from '@everykit/ui';

type Column = 'todo' | 'doing' | 'done';

const TASKS: readonly BoardTask[] = [
  { id: 'posters', title: 'Print the posters', person: { name: 'Leila Amrani' }, due: 'Tuesday' },
  { id: 'stage', title: 'Book the small stage', person: { name: 'Jakob Holm', variant: 'accent' } },
  { id: 'lights', title: 'Test the lights', due: 'Friday' },
];

const BoardColumnExample: FC = () => {
  const [columns, setColumns] = useState<Readonly<Record<string, Column>>>({ lights: 'todo' });
  const cardsIn = (column: Column): readonly BoardTask[] =>
    TASKS.filter(({ id }) => (columns[id] ?? 'doing') === column);
  const move = (id: string, column: Column): void => setColumns({ ...columns, [id]: column });

  return (
    <View style={styles.board}>
      <BoardColumn
        title="To do"
        cards={cardsIn('todo')}
        moves={[{ value: 'doing', label: 'Start', icon: 'play' }]}
        onMove={move}
        empty="Nothing left to start"
      />
      <BoardColumn
        title="In progress"
        limit={2}
        empty="Nobody is working on anything"
        cards={cardsIn('doing')}
        moves={[{ value: 'done', label: 'Done', icon: 'check' }]}
        onMove={move}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  board: { gap: 20 },
});

export { BoardColumnExample };
