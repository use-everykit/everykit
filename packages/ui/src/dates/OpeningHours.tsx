import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text, useRoom } from '../base';
import { Tag } from '../content';
import { useFontScale, useLabels, useLocale, useScript, useTheme } from '../theme';
import { useNow } from './clock';
import { weekdayOf, weekdaysFrom, type Weekday } from './day';
import { formatShortTime, formatTime, weekdayName } from './format';
import { endOf, openStatus, type OpenStatus, type WeekHours } from './hours';
import { HOUR, toMinutes, type TimeRange } from './time';

interface OpeningHoursProps {
  readonly hours: WeekHours;
  /** The day and time at the place, such as `2027-01-15T14:20`. The clock of the device when left out. */
  readonly now?: string;
  readonly weekStart?: Weekday;
}

/** The hours that the bars run between, in minutes since midnight. */
interface Scale {
  readonly from: number;
  readonly length: number;
}

interface DayRowProps extends Scale {
  readonly weekday: Weekday;
  readonly ranges: readonly TimeRange[];
  readonly isToday: boolean;
  /** Puts the bars below the text. */
  readonly isNarrow: boolean;
}

const STACK_BELOW: number = 280;
/** Enough for every day and most hours, as the bars of all days share one scale. */
const COLUMNS = { name: 43, spans: 86 } as const;
/** Arabic has no short names of days, and writes a word before each hour. */
const JOINED_COLUMNS = { name: 60, spans: 104 } as const;

const scaleOf = (hours: WeekHours): Scale => {
  const ranges = Object.values(hours).flat();
  if (ranges.length === 0) return { from: 0, length: 24 * HOUR };
  const from = Math.min(...ranges.map((range) => toMinutes(range.from)));
  const until = Math.max(...ranges.map(endOf));
  const start = Math.floor(from / HOUR) * HOUR;
  return { from: start, length: Math.ceil(until / HOUR) * HOUR - start };
};

const DayRow: FC<DayRowProps> = ({ weekday, ranges, from: start, length, isToday, isNarrow }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const fontScale = useFontScale();
  const columns = useScript().isJoined ? JOINED_COLUMNS : COLUMNS;
  const color = isToday ? 'onTint' : 'ink';
  const spans = ranges.map(({ from, until }) =>
    labels.range(formatShortTime(from, locale), formatShortTime(until, locale)),
  );

  const bars = (
    <View style={isNarrow ? styles.barsBelow : styles.bars}>
      {ranges.map((range) => (
        <View
          key={range.from}
          style={[
            styles.bar,
            {
              start: `${((toMinutes(range.from) - start) / length) * 100}%`,
              width: `${((endOf(range) - toMinutes(range.from)) / length) * 100}%`,
              backgroundColor: colors.primary,
            },
          ]}
        />
      ))}
    </View>
  );

  return (
    <View
      accessible
      role="listitem"
      aria-label={`${weekdayName(weekday, locale)}: ${spans.join(', ') || labels.closed}`}
      style={[styles.day, isToday && { backgroundColor: colors.tint }]}
    >
      <View style={styles.line}>
        <Text weight="semibold" color={color} style={{ minWidth: columns.name * fontScale }}>
          {weekdayName(weekday, locale, 'short')}
        </Text>
        {isNarrow ? <View style={styles.bars} /> : bars}
        <View style={[styles.spans, { minWidth: columns.spans * fontScale }]}>
          {(spans.length === 0 ? [labels.closed] : spans).map((span) => (
            <Text key={span} variant="small" color={color}>
              {span}
            </Text>
          ))}
        </View>
      </View>
      {isNarrow && ranges.length > 0 && bars}
    </View>
  );
};

const MemoDayRow = memo(DayRow);

const OpeningHours: FC<OpeningHoursProps> = ({ hours, now: givenNow, weekStart = 'mon' }) => {
  const labels = useLabels();
  const locale = useLocale();
  const { room, onLayout } = useRoom();
  const scale = scaleOf(hours);
  const now = useNow(givenNow);
  const today = now === undefined ? undefined : weekdayOf(now.slice(0, 10));
  const describe = (status: OpenStatus): string | undefined => {
    if (status.isOpen) {
      return status.until === undefined
        ? undefined
        : labels.openUntil(formatTime(status.until, locale));
    }
    if (status.next === undefined) return undefined;
    const { weekday, time } = status.next;
    return labels.opensAt(
      formatTime(time, locale),
      weekday === today ? undefined : weekdayName(weekday, locale),
    );
  };

  const status =
    now === undefined || today === undefined ? undefined : openStatus(hours, today, now.slice(11));

  const text = status === undefined ? undefined : describe(status);

  return (
    <View style={styles.hours} onLayout={onLayout}>
      {status !== undefined && (
        <View style={styles.status}>
          <Tag tone={status.isOpen ? 'good' : 'neutral'} icon={status.isOpen ? 'check' : 'moon'}>
            {status.isOpen ? labels.open : labels.closed}
          </Tag>
          {text !== undefined && (
            <Text weight="semibold" style={styles.next}>
              {text}
            </Text>
          )}
        </View>
      )}
      <View role="list" style={styles.days}>
        {weekdaysFrom(weekStart).map((weekday) => (
          <MemoDayRow
            {...scale}
            key={weekday}
            weekday={weekday}
            ranges={hours[weekday]}
            isToday={weekday === today}
            isNarrow={room < STACK_BELOW}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  hours: { gap: 12 },
  status: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 10 },
  next: { flexShrink: 1 },
  days: { gap: 4 },
  day: { gap: 8, borderRadius: 13, paddingHorizontal: 12, paddingVertical: 6 },
  line: { minHeight: 28, flexDirection: 'row', alignItems: 'center', gap: 12 },
  bars: { flex: 1, height: 14 },
  barsBelow: { height: 14 },
  bar: { position: 'absolute', top: 0, bottom: 0, borderRadius: 6 },
  spans: { alignItems: 'flex-end' },
});

export { OpeningHours, type OpeningHoursProps };
