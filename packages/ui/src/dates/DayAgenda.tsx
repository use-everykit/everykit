import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { gapForRing, Pressable, Text, useStableHandler } from '../base';
import { useFontScale, useLabels, useLocale, useScript, useTheme } from '../theme';
import { eventColors, type EventLook } from './eventLook';
import { formatShortTime, formatTime } from './format';
import { inLanes, type Lane } from './lanes';
import { HOUR, toMinutes, toTime, type TimeRange } from './time';

/** Ends on the day it starts. */
interface AgendaEvent extends TimeRange {
  readonly id: string;
  readonly title: string;
  readonly look?: EventLook;
}

interface DayAgendaProps {
  /** The events of one day, in any order. */
  readonly events: readonly AgendaEvent[];
  /** The first and the last hour to show, such as `09:00` and `18:00`. */
  readonly from: string;
  readonly until: string;
  /** Draws a line at this time. Leave it out for any day but today. */
  readonly now?: string | undefined;
  readonly onPressEvent: (id: string) => void;
}

interface HoursProps {
  readonly start: number;
  readonly end: number;
  readonly hourHeight: number;
}

interface EventProps extends HoursProps, Lane {
  readonly event: AgendaEvent;
  readonly onPress: (id: string) => void;
}

const HOUR_HEIGHT: number = 74;
const EVENT_GAP: number = gapForRing(2);
const NAMES_WIDTH: number = 54;
const PADDING: number = 6;
/** How high a line is at least, for a title and for a time. */
const TITLE = { size: 17, line: 24 } as const;
const TIME = { size: 14.5, line: 20.5 } as const;

const Event: FC<EventProps> = ({ event, lane, lanes, start, end, hourHeight, onPress }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const { background, foreground } = eventColors[event.look ?? 'plain'];
  const from = Math.max(start, toMinutes(event.from));
  const height = ((Math.min(end, toMinutes(event.until)) - from) / HOUR) * hourHeight - EVENT_GAP;
  const fontScale = useFontScale();
  const { minLineHeight } = useScript();
  const lineOf = ({ size, line }: typeof TITLE | typeof TIME): number =>
    Math.max(line, size * minLineHeight) * fontScale;
  const titleLines = Math.floor((height - PADDING - lineOf(TIME)) / lineOf(TITLE));

  return (
    <Pressable
      role="button"
      aria-label={`${event.title}, ${labels.range(formatTime(event.from, locale), formatTime(event.until, locale))}`}
      onPress={() => onPress(event.id)}
      style={({ pressed }) => [
        styles.event,
        titleLines < 1 && styles.short,
        {
          top: ((from - start) / HOUR) * hourHeight + EVENT_GAP / 2,
          height,
          start: `${(lane / lanes) * 100}%`,
          end: `${((lanes - lane - 1) / lanes) * 100}%`,
        },
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.fill, { backgroundColor: colors[background] }]} />
      <Text
        weight="semibold"
        color={foreground}
        maxFontSizeMultiplier={1.5}
        numberOfLines={Math.max(1, titleLines)}
        style={styles.title}
      >
        {event.title}
      </Text>
      <Text variant="small" color={foreground}>
        {formatTime(event.from, locale)}
      </Text>
    </Pressable>
  );
};

const MemoEvent = memo(Event);

const Hours: FC<HoursProps> = ({ start, end, hourHeight }) => {
  const { colors } = useTheme();
  const fontScale = useFontScale();
  const locale = useLocale();

  return Array.from({ length: Math.floor((end - start) / HOUR) + 1 }, (_, index) => (
    <View key={index} aria-hidden style={[styles.line, { top: index * hourHeight }]}>
      <Text variant="small" color="muted" style={{ width: NAMES_WIDTH * fontScale }}>
        {formatShortTime(toTime(start + index * HOUR), locale)}
      </Text>
      <View style={[styles.rule, { backgroundColor: colors.line }]} />
    </View>
  ));
};

const MemoHours = memo(Hours);

const DayAgenda: FC<DayAgendaProps> = ({ events, from, until, now, onPressEvent }) => {
  const { colors } = useTheme();
  const fontScale = useFontScale();
  const labels = useLabels();
  const locale = useLocale();
  const start = toMinutes(from);
  const end = toMinutes(until);
  const hourHeight = HOUR_HEIGHT * fontScale;
  const press = useStableHandler(onPressEvent);
  const topOf = (minutes: number): number => ((minutes - start) / HOUR) * hourHeight;

  const visible = events.filter(
    (event) => toMinutes(event.until) > start && toMinutes(event.from) < end,
  );
  const minutes = now === undefined ? undefined : toMinutes(now);

  return (
    <View style={[styles.agenda, { height: topOf(end) + 20 * fontScale }]}>
      <MemoHours start={start} end={end} hourHeight={hourHeight} />
      <View style={[styles.events, { top: 10 * fontScale, marginStart: NAMES_WIDTH * fontScale }]}>
        {inLanes(visible).map((placed) => (
          <MemoEvent
            {...placed}
            key={placed.event.id}
            start={start}
            end={end}
            hourHeight={hourHeight}
            onPress={press}
          />
        ))}
        {minutes !== undefined && minutes >= start && minutes <= end && now !== undefined && (
          <View
            accessible
            role="img"
            aria-label={`${labels.now}, ${formatTime(now, locale)}`}
            style={[
              styles.now,
              {
                top: topOf(minutes) - 4,
                backgroundColor: colors.bad,
                borderColor: colors.canvas,
              },
            ]}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  agenda: { width: '100%' },
  line: { position: 'absolute', start: 0, end: 0, flexDirection: 'row', alignItems: 'center' },
  rule: { flex: 1, height: 1 },
  events: { flex: 1 },
  event: {
    position: 'absolute',
    overflow: 'hidden',
    marginHorizontal: gapForRing(0) / 2,
    paddingHorizontal: 14,
    paddingVertical: PADDING,
  },
  /** Leaves a gap between lanes without changing where the text wraps. */
  fill: { position: 'absolute', top: 0, bottom: 0, start: 1, end: 1, borderRadius: 13 },
  short: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 8, paddingVertical: 2 },
  title: { flexShrink: 1 },
  pressed: { opacity: 0.75 },
  now: {
    position: 'absolute',
    start: -8,
    end: 0,
    height: 8,
    borderWidth: 2,
    borderRadius: 4,
    pointerEvents: 'none',
  },
});

export { DayAgenda, type AgendaEvent, type DayAgendaProps };
