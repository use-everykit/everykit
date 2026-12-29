import { memo, type FC } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { Choice, formatDay, gapForRing, Text, useStableHandler } from '../base';
import { Icon, type IconName } from '../icons';
import { useLocale, useTheme } from '../theme';
import { DAYS_IN_WEEK, daysFrom, weekdayOf } from './day';
import { useColumnNames } from './useColumnNames';

interface Habit {
  readonly id: string;
  readonly name: string;
  readonly icon: IconName;
}

interface HabitWeekProps {
  /** The first of the seven days. */
  readonly start: string;
  readonly habits: readonly Habit[];
  /** The ISO days on which each habit was kept, by its id. */
  readonly done: Readonly<Record<string, readonly string[]>>;
  readonly onToggle: (id: string, day: string) => void;
}

interface DayProps {
  readonly habit: string;
  readonly name: string;
  readonly day: string;
  readonly dayName: string;
  readonly checked: boolean;
  /** Whether the day next to it is done too, so that they grow together. */
  readonly joinsBefore: boolean;
  readonly joinsAfter: boolean;
  /** How far the name of the day may grow. */
  readonly largestName: number;
  readonly onToggle: HabitWeekProps['onToggle'];
}

const CORNER: number = 15;
const NAME_SIZE: number = 15;
const LARGEST_NAME: number = 1.4;

const Day: FC<DayProps> = ({
  habit,
  name,
  day,
  dayName,
  checked,
  joinsBefore,
  joinsAfter,
  largestName,
  onToggle,
}) => {
  const { colors } = useTheme();
  const locale = useLocale();
  const start = joinsBefore ? 0 : CORNER;
  const end = joinsAfter ? 0 : CORNER;

  return (
    <View
      style={[
        styles.cell,
        joinsBefore ? styles.joined : styles.gapBefore,
        !joinsAfter && styles.gapAfter,
      ]}
    >
      <Choice
        role="checkbox"
        label={`${name}, ${formatDay(day, locale, { weekday: 'long' })}`}
        checked={checked}
        onPress={() => onToggle(habit, day)}
        style={[
          styles.day,
          {
            borderTopStartRadius: start,
            borderBottomStartRadius: start,
            borderTopEndRadius: end,
            borderBottomEndRadius: end,
            backgroundColor: checked ? colors.primary : colors.surface,
          },
        ]}
      >
        <Text
          variant="label"
          weight={checked ? 'semibold' : 'regular'}
          color={checked ? 'onPrimary' : 'ink'}
          maxFontSizeMultiplier={largestName}
        >
          {dayName}
        </Text>
      </Choice>
    </View>
  );
};

const MemoDay = memo(Day);

const HabitWeek: FC<HabitWeekProps> = ({ start, habits, done, onToggle }) => {
  const days = daysFrom(start, DAYS_IN_WEEK);
  const { names, largestScale, onLayout } = useColumnNames(
    days.map(weekdayOf),
    NAME_SIZE,
    LARGEST_NAME,
  );
  const toggle = useStableHandler(onToggle);

  return (
    <View onLayout={onLayout} style={styles.habits}>
      {habits.map(({ id, name, icon }) => {
        const isDone = (day: string | undefined): boolean =>
          day !== undefined && done[id]?.includes(day) === true;
        return (
          <View key={id} role="group" aria-label={name} style={styles.habit}>
            <View style={styles.name}>
              <Icon name={icon} />
              <Text weight="semibold" style={styles.nameText}>
                {name}
              </Text>
            </View>
            <View style={styles.week}>
              {days.map((day, index) => (
                <MemoDay
                  key={day}
                  habit={id}
                  name={name}
                  day={day}
                  dayName={names[index] ?? ''}
                  checked={isDone(day)}
                  joinsBefore={isDone(day) && isDone(days[index - 1])}
                  joinsAfter={isDone(day) && isDone(days[index + 1])}
                  largestName={largestScale}
                  onToggle={toggle}
                />
              ))}
            </View>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  habits: { gap: 16 },
  habit: { gap: 7 },
  name: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  nameText: { flexShrink: 1 },
  week: { flexDirection: 'row', gap: gapForRing(0) },
  cell: { flex: 1 },
  // Closes the hairline that rounding leaves between two days in a row.
  joined: { marginStart: Platform.isTV ? 0 : -0.5 },
  gapBefore: { paddingStart: 2 },
  gapAfter: { paddingEnd: 2 },
  day: { minHeight: 46, alignItems: 'center', justifyContent: 'center' },
});

export { HabitWeek, type Habit, type HabitWeekProps };
