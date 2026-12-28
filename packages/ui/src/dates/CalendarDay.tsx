import { memo, type FC } from 'react';
import { StyleSheet, type ViewStyle } from 'react-native';

import { Choice, formatDay, Text } from '../base';
import { useLocale, useTheme, type ColorName } from '../theme';
import { dayOfMonth } from './day';

/** Where a day lies in the range that was picked. A single day is `alone`. */
type RangePart = 'none' | 'alone' | 'from' | 'between' | 'until';

interface CalendarDayProps {
  readonly day: string;
  readonly role: 'checkbox' | 'radio';
  readonly part: RangePart;
  readonly isToday: boolean;
  readonly disabled: boolean;
  readonly isTabStop: boolean;
  readonly onPress: (day: string) => void;
}

const CORNER: number = 14;

const cornersOf = (part: RangePart, joined: number): ViewStyle => {
  const start = part === 'between' || part === 'until' ? joined : CORNER;
  const end = part === 'between' || part === 'from' ? joined : CORNER;
  return {
    borderTopStartRadius: start,
    borderBottomStartRadius: start,
    borderTopEndRadius: end,
    borderBottomEndRadius: end,
  };
};

const foregroundOf = (part: RangePart, disabled: boolean): ColorName => {
  if (part === 'between') return 'onTint';
  if (part !== 'none') return 'onPrimary';
  return disabled ? 'muted' : 'ink';
};

const CalendarDay: FC<CalendarDayProps> = ({
  day,
  role,
  part,
  isToday,
  disabled,
  isTabStop,
  onPress,
}) => {
  const { colors, corners } = useTheme();
  const locale = useLocale();
  const isEnd = part !== 'none' && part !== 'between';

  return (
    <Choice
      role={role}
      label={formatDay(day, locale, {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })}
      checked={part !== 'none'}
      disabled={disabled}
      fades={false}
      isTabStop={isTabStop}
      onPress={() => onPress(day)}
      style={[
        styles.day,
        cornersOf(part, corners.joined),
        isEnd && { backgroundColor: colors.primary },
        part === 'between' && { backgroundColor: colors.tint },
        isToday && part === 'none' && { borderWidth: 2, borderColor: colors.line },
      ]}
    >
      <Text
        weight={isEnd ? 'semibold' : 'regular'}
        color={foregroundOf(part, disabled)}
        maxFontSizeMultiplier={1.5}
        style={disabled && styles.struck}
      >
        {dayOfMonth(day)}
      </Text>
    </Choice>
  );
};

const styles = StyleSheet.create({
  day: {
    flex: 1,
    minHeight: 44,
    marginHorizontal: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  struck: { textDecorationLine: 'line-through' },
});

const MemoCalendarDay = memo(CalendarDay);

export { MemoCalendarDay as CalendarDay, type CalendarDayProps, type RangePart };
