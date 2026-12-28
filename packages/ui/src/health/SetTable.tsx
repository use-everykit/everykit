import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, numberFormatter, Text, useRoom } from '../base';
import { useLabels, useLocale } from '../theme';
import { setColumns, SetRow } from './SetRow';
import { liftedIn, type WorkoutSet } from './workout';

interface SetTableProps {
  /** The exercise, such as "Squat". */
  readonly title: string;
  readonly sets: readonly WorkoutSet[];
  readonly onChange: (sets: readonly WorkoutSet[]) => void;
  /** The unit of the weights, such as kg. */
  readonly unit: string;
}

const STACK_BELOW: number = 240;

const SetTable: FC<SetTableProps> = ({ title, sets, onChange, unit }) => {
  const labels = useLabels();
  const locale = useLocale();
  const { room, onLayout } = useRoom();
  const isNarrow = room < STACK_BELOW;
  const done = sets.filter((set) => set.done);
  const lifted = numberFormatter(locale).format(liftedIn(done));

  const change = (index: number, set: WorkoutSet): void =>
    onChange(sets.map((other, at) => (at === index ? set : other)));

  return (
    <View role="group" aria-label={title} onLayout={onLayout} style={styles.table}>
      <View>
        <Text variant="heading">{title}</Text>
        <Text role="status">{labels.setsDone(done.length, sets.length, `${lifted} ${unit}`)}</Text>
      </View>
      <View style={styles.rows}>
        <View aria-hidden style={setColumns.row}>
          <Text variant="small" style={setColumns.number}>
            {labels.set}
          </Text>
          {!isNarrow && (
            <Text variant="small" style={setColumns.last}>
              {labels.lastTime}
            </Text>
          )}
          <Text variant="small" style={[setColumns.amount, styles.centered]}>
            {unit}
          </Text>
          <Text variant="small" style={[setColumns.amount, styles.centered]}>
            {labels.reps}
          </Text>
          <View style={styles.aboveDone} />
        </View>
        <Group>
          {sets.map((set, index) => (
            <SetRow
              key={index}
              index={index}
              set={set}
              unit={unit}
              isNarrow={isNarrow}
              onChange={change}
            />
          ))}
        </Group>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  table: { gap: 10 },
  rows: { gap: 4 },
  aboveDone: { width: setColumns.done.width },
  centered: { textAlign: 'center' },
});

export { SetTable, type SetTableProps };
