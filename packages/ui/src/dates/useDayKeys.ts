import { useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { Platform, type HostInstance, type ViewProps } from 'react-native';

import { useIsRtl } from '../theme';
import {
  addDays,
  addMonths,
  dayOfMonth,
  DAYS_IN_WEEK,
  makeDay,
  monthOf,
  startOfWeek,
  type Weekday,
} from './day';

interface DayKeysOptions {
  readonly month: string;
  readonly weekStart: Weekday;
  /** The days that the tab key stops at when they are in this month, the best one first. */
  readonly stops: readonly (string | undefined)[];
  readonly min?: string | undefined;
  readonly max?: string | undefined;
  readonly onMonthChange: (month: string) => void;
}

interface DayKeys {
  readonly tabStop: string;
  /** Goes on a view with the days of the month in it and nothing else to choose. */
  readonly ref: RefObject<HostInstance | null>;
  readonly keyProps: ViewProps;
  /** Call this for a day that was pressed. */
  readonly moveTo: (day: string) => void;
}

const DAYS: string = '[role="radio"], [role="checkbox"]';

/** Where a key of the keyboard goes from a day, or undefined for any other key. */
const dayAfterKey = (
  key: string,
  day: string,
  weekStart: Weekday,
  isMirrored: boolean,
): string | undefined => {
  const forward = isMirrored ? -1 : 1;
  if (key === 'ArrowRight') return addDays(day, forward);
  if (key === 'ArrowLeft') return addDays(day, -forward);
  if (key === 'ArrowDown') return addDays(day, DAYS_IN_WEEK);
  if (key === 'ArrowUp') return addDays(day, -DAYS_IN_WEEK);
  if (key === 'Home') return startOfWeek(day, weekStart);
  if (key === 'End') return addDays(startOfWeek(day, weekStart), DAYS_IN_WEEK - 1);
  if (key === 'PageDown') return addMonths(day, 1);
  if (key === 'PageUp') return addMonths(day, -1);
  return undefined;
};

const within = (day: string, min: string | undefined, max: string | undefined): string => {
  if (min !== undefined && day < min) return min;
  return max !== undefined && day > max ? max : day;
};

const daysIn = (grid: HostInstance | null): readonly HTMLElement[] =>
  Platform.OS === 'web' && grid instanceof HTMLElement
    ? Array.from(grid.querySelectorAll<HTMLElement>(DAYS))
    : [];

/** Walks through the days of a month on the web, and on into the months around it. */
const useDayKeys = ({
  month,
  weekStart,
  stops,
  min,
  max,
  onMonthChange,
}: DayKeysOptions): DayKeys => {
  const isMirrored = useIsRtl();
  const ref = useRef<HostInstance>(null);
  /** The day that gets the focus once its month shows. */
  const next = useRef<string | undefined>(undefined);
  const [current, setCurrent] = useState<string | undefined>(undefined);
  const tabStop =
    [current, ...stops].find((day) => day !== undefined && monthOf(day) === month) ??
    within(`${month}-01`, min, max);

  useLayoutEffect(() => {
    if (next.current === undefined || monthOf(next.current) !== month) return;
    daysIn(ref.current)[dayOfMonth(next.current) - 1]?.focus();
    next.current = undefined;
  }, [month]);

  const onKeyDown: ViewProps['onKeyDown'] = (event) => {
    const days = daysIn(ref.current);
    const index = days.findIndex((day) => day === document.activeElement);
    if (index === -1) return;
    const [year = 0, monthNumber = 0] = month.split('-').map(Number);
    const { key } = event.nativeEvent;
    const reached = dayAfterKey(key, makeDay(year, monthNumber, index + 1), weekStart, isMirrored);
    if (reached === undefined) return;
    event.preventDefault();
    const day = within(reached, min, max);
    setCurrent(day);
    if (monthOf(day) === month) {
      days[dayOfMonth(day) - 1]?.focus();
    } else {
      next.current = day;
      onMonthChange(monthOf(day));
    }
  };

  return {
    tabStop,
    ref,
    keyProps: Platform.OS === 'web' ? { onKeyDown } : {},
    moveTo: setCurrent,
  };
};

export { dayAfterKey, useDayKeys, type DayKeys, type DayKeysOptions };
