import { useState, type FC } from 'react';
import { StyleSheet } from 'react-native';

import {
  Group,
  Icon,
  PART_GAP,
  Pressable,
  ScrollView,
  Text,
  usePlaceStyle,
  useTheme,
} from '@everykit/ui';

const DRILLS: readonly string[] = ['Squats', 'Lunges', 'Plank', 'Push-ups', 'Step-ups', 'Rowing'];
const ROW: number = 56;
/** Three rows and half of the next one, to show that there are more. */
const HEIGHT: number = 3.5 * ROW + 3 * PART_GAP;

interface DrillProps {
  readonly name: string;
}

const Drill: FC<DrillProps> = ({ name }) => {
  const { colors } = useTheme();
  const [isDone, setIsDone] = useState<boolean>(name === 'Squats');

  return (
    <Pressable
      role="checkbox"
      aria-checked={isDone}
      onPress={() => setIsDone(!isDone)}
      style={[styles.row, usePlaceStyle(), { backgroundColor: colors.surface }]}
    >
      <Text>{name}</Text>
      {isDone && <Icon name="check" color="good" />}
    </Pressable>
  );
};

const PartGapExample: FC = () => (
  <ScrollView style={{ maxHeight: HEIGHT }}>
    <Group>
      {DRILLS.map((name) => (
        <Drill key={name} name={name} />
      ))}
    </Group>
  </ScrollView>
);

const styles = StyleSheet.create({
  row: {
    height: ROW,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
  },
});

export { PartGapExample };
