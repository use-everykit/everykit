import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Choice, formatDay, Group, Text, useStableHandler } from '../base';
import { ListItem } from '../content';
import { useLabels, useLocale, useTheme } from '../theme';
import { dayOfMonth, type Weekday } from './day';
import { MonthGrid } from './MonthGrid';
import { MonthHeader } from './MonthHeader';
import { useDayKeys } from './useDayKeys';

interface MonthPlansProps {
  /** Such as `2027-02`. */
  readonly month: string;
  readonly onMonthChange: (month: string) => void;
  /** What is planned on each ISO day. */
  readonly plans: Readonly<Record<string, readonly string[]>>;
  readonly value: string | undefined;
  readonly onChange: (day: string) => void;
  readonly weekStart?: Weekday;
}

interface DayProps {
  readonly day: string;
  readonly plans: number;
  readonly checked: boolean;
  readonly isTabStop: boolean;
  readonly onPress: (day: string) => void;
}

const MAX_DOTS: number = 3;

const Day: FC<DayProps> = ({ day, plans, checked, isTabStop, onPress }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const color = checked ? 'onPrimary' : 'ink';

  return (
    <Choice
      role="radio"
      label={`${formatDay(day, locale)}, ${plans === 0 ? labels.nothingPlanned : labels.planCount(plans)}`}
      checked={checked}
      isTabStop={isTabStop}
      onPress={() => onPress(day)}
      style={[styles.day, checked && { backgroundColor: colors.primary }]}
    >
      <Text weight={checked ? 'semibold' : 'regular'} color={color} maxFontSizeMultiplier={1.5}>
        {dayOfMonth(day)}
      </Text>
      <View style={styles.dots}>
        {Array.from({ length: Math.min(plans, MAX_DOTS) }, (_, index) => (
          <View
            key={index}
            style={[styles.dot, { backgroundColor: checked ? colors.onPrimary : colors.primary }]}
          />
        ))}
      </View>
    </Choice>
  );
};

const MemoDay = memo(Day);

const MonthPlans: FC<MonthPlansProps> = ({
  month,
  onMonthChange,
  plans,
  value,
  onChange,
  weekStart = 'mon',
}) => {
  const labels = useLabels();
  const chosen = value === undefined ? undefined : (plans[value] ?? []);

  const { tabStop, ref, keyProps, moveTo } = useDayKeys({
    month,
    weekStart,
    stops: [value],
    onMonthChange,
  });
  const press = useStableHandler((day: string): void => {
    moveTo(day);
    onChange(day);
  });

  return (
    <View style={styles.month}>
      <MonthHeader month={month} onChange={onMonthChange} />
      <MonthGrid
        month={month}
        weekStart={weekStart}
        role="radiogroup"
        gridRef={ref}
        keyProps={keyProps}
        renderDay={(day) => (
          <MemoDay
            day={day}
            plans={plans[day]?.length ?? 0}
            checked={day === value}
            isTabStop={day === tabStop}
            onPress={press}
          />
        )}
      />
      {chosen !== undefined && (
        <Group aria-live="polite">
          {(chosen.length === 0 ? [labels.nothingPlanned] : chosen).map((plan, index) => (
            <ListItem key={index} title={plan} />
          ))}
        </Group>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  month: { gap: 14 },
  day: {
    flex: 1,
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    borderRadius: 14,
    paddingTop: 4,
    paddingBottom: 6,
  },
  dots: { height: 6, flexDirection: 'row', gap: 3 },
  dot: { width: 6, height: 6, borderRadius: 3 },
});

export { MonthPlans, type MonthPlansProps };
