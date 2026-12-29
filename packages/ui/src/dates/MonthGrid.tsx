import { Fragment, memo, type FC, type ReactNode, type RefObject } from 'react';
import { StyleSheet, View, type HostInstance, type ViewProps } from 'react-native';

import { BUTTON_GAP, formatDay, gapForRing, Text } from '../base';
import { useLocale } from '../theme';
import { monthGrid, weekdaysFrom, type Weekday } from './day';
import { useColumnNames } from './useColumnNames';

interface MonthGridProps {
  readonly month: string;
  readonly weekStart: Weekday;
  /** What the days are together, such as a radio group. */
  readonly role: 'group' | 'radiogroup';
  readonly gridRef: RefObject<HostInstance | null>;
  readonly keyProps: ViewProps;
  readonly renderDay: (day: string) => ReactNode;
}

const NAME_SIZE: number = 14.5;
const LARGEST_NAME: number = 1.3;

const WeekdayNames: FC<Pick<MonthGridProps, 'weekStart'>> = ({ weekStart }) => {
  const { names, largestScale, onLayout } = useColumnNames(
    weekdaysFrom(weekStart),
    NAME_SIZE,
    LARGEST_NAME,
  );

  return (
    <View aria-hidden onLayout={onLayout} style={styles.week}>
      {names.map((name, index) => (
        <Text
          key={index}
          variant="small"
          color="muted"
          maxFontSizeMultiplier={largestScale}
          style={styles.name}
        >
          {name}
        </Text>
      ))}
    </View>
  );
};

const MemoWeekdayNames = memo(WeekdayNames);

const MonthGrid: FC<MonthGridProps> = ({
  month,
  weekStart,
  role,
  gridRef,
  keyProps,
  renderDay,
}) => {
  const locale = useLocale();

  return (
    <View style={styles.weeks}>
      <MemoWeekdayNames weekStart={weekStart} />
      <View
        ref={gridRef}
        {...keyProps}
        role={role}
        aria-label={formatDay(`${month}-01`, locale, { month: 'long', year: 'numeric' })}
        style={styles.weeks}
      >
        {monthGrid(month, weekStart).map((week, row) => (
          <View key={row} style={styles.week}>
            {week.map((day, column) =>
              day === null ? (
                <View key={column} style={styles.gap} />
              ) : (
                <Fragment key={column}>{renderDay(day)}</Fragment>
              ),
            )}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  weeks: { gap: gapForRing(5) },
  week: { flexDirection: 'row', gap: BUTTON_GAP },
  name: { flex: 1, textAlign: 'center' },
  gap: { flex: 1 },
});

export { MonthGrid, type MonthGridProps };
