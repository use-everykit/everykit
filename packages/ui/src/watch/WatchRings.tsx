import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg from 'react-native-svg';

import { useNumber } from '../base';
import { Ring, type Goal } from '../charts';
import { Icon } from '../icons';
import { useLabels, useTheme, type ColorName } from '../theme';
import { DialNumber } from './DialNumber';
import { RowContent } from './RowContent';
import { useRowStyle } from './useRowStyle';
import { WatchList } from './WatchList';

interface WatchRingsProps {
  /** Up to three, from the outer ring to the inner one. */
  readonly goals: readonly Goal[];
}

const SIDE: number = 132;
const THICKNESS: number = 14;
/** From one ring to the next. */
const STEP: number = 18;
const COLORS: readonly ColorName[] = ['primary', 'accent', 'note'];

const GoalRow: FC<{ readonly goal: Goal; readonly color: ColorName }> = ({
  goal: { label, icon, text },
  color,
}) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const row = useRowStyle();

  return (
    <View
      accessible
      aria-label={labels.joined([label, text])}
      style={[row, { backgroundColor: colors.surface }]}
    >
      <RowContent
        start={<Icon name={icon} size={22} color={color} />}
        title={text}
        detail={label}
      />
    </View>
  );
};

/** What is left of the goals of a day. Goes inside a `WatchScreen`. */
const WatchRings: FC<WatchRingsProps> = ({ goals }) => {
  const percent = useNumber({ style: 'percent' });
  const [first] = goals;
  const colored = goals.map((goal, index) => ({ goal, color: COLORS[index] ?? 'primary' }));

  return (
    <>
      <View aria-hidden importantForAccessibility="no-hide-descendants" style={styles.rings}>
        <Svg width={SIDE} height={SIDE} style={StyleSheet.absoluteFill}>
          {colored.map(({ goal, color }, index) => (
            <Ring
              key={goal.label}
              center={SIDE / 2}
              radius={(SIDE - THICKNESS) / 2 - index * STEP}
              thickness={THICKNESS}
              share={goal.value / goal.goal}
              color={color}
              track="surface"
            />
          ))}
        </Svg>
        {goals.length === 1 && first !== undefined && (
          <DialNumber>{percent(first.value / first.goal)}</DialNumber>
        )}
      </View>
      <WatchList>
        {colored.map(({ goal, color }) => (
          <GoalRow key={goal.label} goal={goal} color={color} />
        ))}
      </WatchList>
    </>
  );
};

const styles = StyleSheet.create({
  rings: {
    width: SIDE,
    height: SIDE,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const MemoWatchRings = memo(WatchRings);

export { MemoWatchRings as WatchRings, type WatchRingsProps };
