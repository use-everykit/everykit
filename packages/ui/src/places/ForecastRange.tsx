import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { formatDay, Text, useRoom } from '../base';
import { Icon, type IconName } from '../icons';
import { useFontScale, useLabels, useLocale, useTheme } from '../theme';
import { formatDegrees } from './degrees';

interface ForecastDay {
  readonly day: string;
  readonly low: number;
  readonly high: number;
  readonly icon: IconName;
  /** Such as "Snow showers", read aloud in place of the icon. */
  readonly text: string;
}

interface ForecastRangeProps {
  readonly days: readonly ForecastDay[];
  readonly today: string;
}

interface DayRowProps {
  readonly forecast: ForecastDay;
  readonly isToday: boolean;
  readonly lowest: number;
  readonly highest: number;
  /** Puts the bar below the words. */
  readonly isNarrow: boolean;
}

const STACK_BELOW: number = 250;
const NAME_WIDTH: number = 60;
const DEGREES_WIDTH: number = 38;

const DayRow: FC<DayRowProps> = ({ forecast, isToday, lowest, highest, isNarrow }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const fontScale = useFontScale();
  const { day, low, high, icon, text } = forecast;

  const name = isToday ? labels.today : formatDay(day, locale, { weekday: 'short' });
  const spoken = isToday ? labels.today : formatDay(day, locale, { weekday: 'long' });
  const [night, noon] = [formatDegrees(low, locale), formatDegrees(high, locale)];
  const degreesWidth = { minWidth: DEGREES_WIDTH * fontScale };
  const bar = (
    <View style={[styles.scale, !isNarrow && styles.beside, { backgroundColor: colors.surface }]}>
      <View style={{ flex: low - lowest }} />
      <View style={[styles.bar, { flex: high - low, backgroundColor: colors.primary }]} />
      <View style={{ flex: highest - high }} />
    </View>
  );

  return (
    <View
      accessible
      role="listitem"
      aria-label={`${spoken}, ${text}, ${labels.range(night, noon)}`}
      style={styles.day}
    >
      <View style={styles.row}>
        <Text
          weight="semibold"
          style={isNarrow ? styles.name : { minWidth: NAME_WIDTH * fontScale }}
        >
          {name}
        </Text>
        <Icon name={icon} />
        <Text style={[styles.degrees, degreesWidth]}>{night}</Text>
        {!isNarrow && bar}
        <Text style={[styles.degrees, degreesWidth]}>{noon}</Text>
      </View>
      {isNarrow && bar}
    </View>
  );
};

const MemoDayRow = memo(DayRow);

/** Every bar lies on one scale, from the coldest night to the warmest day. */
const ForecastRange: FC<ForecastRangeProps> = ({ days, today }) => {
  const { room, onLayout } = useRoom();
  const lowest = Math.min(...days.map((day) => day.low));
  const highest = Math.max(...days.map((day) => day.high));

  return (
    <View role="list" onLayout={onLayout}>
      {days.map((forecast) => (
        <MemoDayRow
          key={forecast.day}
          forecast={forecast}
          isToday={forecast.day === today}
          lowest={lowest}
          highest={highest}
          isNarrow={room < STACK_BELOW}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  day: { minHeight: 40, justifyContent: 'center', paddingVertical: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  name: { flex: 1 },
  degrees: { textAlign: 'end' },
  scale: { height: 12, flexDirection: 'row', borderRadius: 6 },
  beside: { flex: 1 },
  // A day as warm as its night still shows as a dot.
  bar: { minWidth: 12, borderRadius: 6 },
});

export { ForecastRange, type ForecastDay, type ForecastRangeProps };
