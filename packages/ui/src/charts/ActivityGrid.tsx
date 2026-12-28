import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { sameList, Text } from '../base';
import { useTheme } from '../theme';
import { ActivityDot, type ActivityLevel } from './ActivityDot';
import { AxisLabels } from './AxisLabels';
import { Readout } from './Readout';
import { useScrub } from './useScrub';

interface ActivityWeek {
  /** Such as "30 km". */
  readonly title: string;
  /** Such as "4 runs in the week of 28 December". */
  readonly detail: string;
  /** Seven of them. A day that is still to come is a rest day. */
  readonly days: readonly ActivityLevel[];
}

interface ActivityGridProps {
  readonly label: string;
  readonly weeks: readonly ActivityWeek[];
  /** The index of the chosen week. */
  readonly value: number;
  readonly onChange: (value: number) => void;
  /** What a small, a middle and a large square stand for. */
  readonly levels: readonly [string, string, string];
  /** Written below the grid, spread from its start to its end. */
  readonly axis: readonly string[];
}

/** A large dot with the outline and a little air around it. */
const ROOM_PER_WEEK: number = 21;

const LEVELS: readonly ActivityLevel[] = [0, 1, 2];

interface WeekProps {
  readonly days: readonly ActivityLevel[];
  readonly isChosen: boolean;
  readonly scale: number;
}

const Week: FC<WeekProps> = ({ days, isChosen, scale }) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.week,
        isChosen ? { borderColor: colors.primary, backgroundColor: colors.tint } : styles.plain,
      ]}
    >
      {days.map((level, day) => (
        <View key={day} style={styles.day}>
          <ActivityDot level={level} scale={scale} />
        </View>
      ))}
    </View>
  );
};

const MemoWeek = memo(
  Week,
  (one, other) =>
    one.isChosen === other.isChosen && one.scale === other.scale && sameList(one.days, other.days),
);

const ActivityGrid: FC<ActivityGridProps> = ({ label, weeks, value, onChange, levels, axis }) => {
  const chosen = weeks[value];
  const title = chosen?.title ?? '';
  const detail = chosen?.detail ?? '';

  const { ref, width, scrubProps } = useScrub({
    label,
    text: `${title}, ${detail}`,
    count: weeks.length,
    value,
    onChange,
    indexAt: (share) => Math.floor(share * weeks.length),
  });
  const scale = Math.min(1, width / weeks.length / ROOM_PER_WEEK);

  return (
    <View>
      <Readout title={title} detail={detail} />
      <View ref={ref} {...scrubProps} style={styles.weeks}>
        {weeks.map(({ days }, index) => (
          <MemoWeek key={index} days={days} isChosen={index === value} scale={scale} />
        ))}
      </View>
      <AxisLabels labels={axis} />
      <View style={styles.legend}>
        {LEVELS.map((level) => (
          <View key={level} style={styles.level}>
            <ActivityDot level={level} />
            <Text variant="label" weight="regular">
              {levels[level]}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  weeks: { flexDirection: 'row', marginTop: 10, userSelect: 'none' },
  week: { flex: 1, borderWidth: 2, borderRadius: 6 },
  plain: { borderColor: 'transparent' },
  day: { height: 22, alignItems: 'center', justifyContent: 'center' },
  legend: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 20, rowGap: 6, paddingTop: 12 },
  level: { flexDirection: 'row', alignItems: 'center', gap: 8 },
});

const MemoActivityGrid = memo(ActivityGrid);

export { MemoActivityGrid as ActivityGrid, type ActivityGridProps, type ActivityWeek };
