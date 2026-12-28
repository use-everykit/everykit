import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { useStableHandler } from '../base';
import { CalendarDay, type RangePart } from './CalendarDay';
import { useToday } from './clock';
import { extendRange, monthOf, type DateRange, type Weekday } from './day';
import { MonthGrid } from './MonthGrid';
import { MonthHeader } from './MonthHeader';
import { useDayKeys } from './useDayKeys';

interface DayChoice {
  readonly mode?: 'single';
  /** An ISO day such as `2027-01-14`. */
  readonly value: string | undefined;
  readonly onChange: (day: string) => void;
}

interface RangeChoice {
  readonly mode: 'range';
  readonly value: DateRange | undefined;
  /** Runs after the first press too, with a range that has no last day yet. */
  readonly onChange: (range: DateRange) => void;
}

interface CalendarOptions {
  readonly min?: string | undefined;
  readonly max?: string | undefined;
  readonly isDisabled?: ((day: string) => boolean) | undefined;
  /** Gets a ring. Read from the clock of the device when left out. */
  readonly today?: string | undefined;
  readonly weekStart?: Weekday | undefined;
}

type CalendarProps = CalendarOptions & (DayChoice | RangeChoice);

const Calendar: FC<CalendarProps> = (props) => {
  const { min, max, isDisabled, weekStart = 'mon' } = props;
  const today = useToday(props.today);
  const [turnedTo, setTurnedTo] = useState<string | undefined>(undefined);

  const range = props.mode === 'range' ? props.value : undefined;
  const from = props.mode === 'range' ? props.value?.from : props.value;
  const until = props.mode === 'range' ? props.value?.until : undefined;
  const shown = turnedTo ?? from ?? min ?? today;
  const month = monthOf(shown ?? '');
  const { tabStop, ref, keyProps, moveTo } = useDayKeys({
    month,
    weekStart,
    stops: [from, today],
    min,
    max,
    onMonthChange: setTurnedTo,
  });

  const press = useStableHandler((day: string): void => {
    moveTo(day);
    if (props.mode === 'range') props.onChange(extendRange(range, day));
    else props.onChange(day);
  });

  // The server does not know what day it is where the page is read.
  if (shown === undefined) return <View style={styles.waiting} />;

  const partOf = (day: string): RangePart => {
    if (day === from) return until === undefined || until === from ? 'alone' : 'from';
    if (day === until) return 'until';
    const isBetween = from !== undefined && until !== undefined && day > from && day < until;
    return isBetween ? 'between' : 'none';
  };

  return (
    <View style={styles.calendar}>
      <MonthHeader month={month} min={min} max={max} onChange={setTurnedTo} />
      <MonthGrid
        month={month}
        weekStart={weekStart}
        role={props.mode === 'range' ? 'group' : 'radiogroup'}
        gridRef={ref}
        keyProps={keyProps}
        renderDay={(day) => (
          <CalendarDay
            day={day}
            role={props.mode === 'range' ? 'checkbox' : 'radio'}
            part={partOf(day)}
            isToday={day === today}
            disabled={
              (min !== undefined && day < min) ||
              (max !== undefined && day > max) ||
              isDisabled?.(day) === true
            }
            isTabStop={day === tabStop}
            onPress={press}
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  calendar: { gap: 14 },
  waiting: { minHeight: 340 },
});

export { Calendar, type CalendarOptions, type CalendarProps };
