import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg from 'react-native-svg';

import { Text, useRoomForWords } from '../base';
import { Icon, type IconName } from '../icons';
import { useLabels, type ColorName } from '../theme';
import { Ring } from './Ring';

interface Goal {
  readonly label: string;
  readonly icon: IconName;
  readonly value: number;
  readonly goal: number;
  /** Such as "6.2 of 8 km". */
  readonly text: string;
}

interface GoalRingsProps {
  /** Up to three, from the outer ring to the inner one. */
  readonly goals: readonly Goal[];
}

const SIDE: number = 158;
const THICKNESS: number = 18;
const COLORS: readonly ColorName[] = ['primary', 'line', 'accent'];

const GoalRings: FC<GoalRingsProps> = ({ goals }) => {
  const words = useRoomForWords(150);
  const labels = useLabels();
  const ringNames = [labels.outerRing, labels.middleRing, labels.innerRing];

  return (
    <View style={styles.goals}>
      <Svg width={SIDE} height={SIDE} aria-hidden>
        {goals.map(({ label, value, goal }, index) => (
          <Ring
            key={label}
            center={SIDE / 2}
            radius={70 - index * 21}
            thickness={THICKNESS}
            share={value / goal}
            color={COLORS[index] ?? 'primary'}
            track="surface"
          />
        ))}
      </Svg>
      <View style={[styles.list, words]}>
        {goals.map(({ label, icon, text }, index) => {
          const detail = labels.joined([label, ringNames[index] ?? '']);
          return (
            <View key={label} accessible aria-label={`${text}, ${detail}`} style={styles.goal}>
              <Icon name={icon} />
              <View style={styles.words}>
                <Text weight="semibold">{text}</Text>
                <Text variant="small" color="muted">
                  {detail}
                </Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  goals: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 20 },
  list: { gap: 10 },
  goal: { flexDirection: 'row', gap: 10 },
  words: { flex: 1 },
});

const MemoGoalRings = memo(GoalRings);

export { MemoGoalRings as GoalRings, type Goal, type GoalRingsProps };
