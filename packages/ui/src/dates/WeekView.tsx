import { memo, type FC } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import {
  Choice,
  formatDay,
  Group,
  PART_GAP,
  radioKeys,
  tabStop,
  Text,
  usePlaceStyle,
  useStableHandler,
} from '../base';
import { Icon, type IconName } from '../icons';
import { useLabels, useLocale, useTheme } from '../theme';
import { addDays, dayOfMonth, DAYS_IN_WEEK, daysFrom, weekdayOf } from './day';
import { eventColors, type EventLook } from './eventLook';
import { formatTime } from './format';
import { inLanes, type Lane } from './lanes';
import { toMinutes, type TimeRange } from './time';
import { touchArea, type TouchArea } from './touchArea';
import { useColumnNames } from './useColumnNames';

/** Ends on the day it starts. */
interface WeekEvent extends TimeRange {
  readonly id: string;
  readonly title: string;
  /** An ISO day such as `2027-01-14`. */
  readonly day: string;
  readonly icon: IconName;
  readonly look?: EventLook;
}

interface WeekViewProps {
  /** The first of the seven days. */
  readonly start: string;
  readonly events: readonly WeekEvent[];
  readonly value: string | undefined;
  readonly onChange: (id: string) => void;
  /** The hours that the columns run between. */
  readonly from?: string;
  readonly until?: string;
  readonly today?: string | undefined;
}

interface ColumnProps extends TimeRange {
  readonly day: string;
  /** All events of the week. The column shows those of its day. */
  readonly events: readonly WeekEvent[];
  /** The id of the chosen event, for the column that has it. */
  readonly value: string | undefined;
  readonly tabStop: string | undefined;
  readonly onPick: (id: string) => void;
}

interface BlockProps extends Lane, TouchArea {
  readonly event: WeekEvent;
  readonly checked: boolean;
  readonly isTabStop: boolean;
  /** The hours of the column, in minutes since midnight. */
  readonly start: number;
  readonly length: number;
  readonly onPick: (id: string) => void;
}

const COLUMN_HEIGHT: number = 260;
const MIN_TOUCH_HEIGHT: number = 44;
const NAME_SIZE: number = 14.5;
const LARGEST_NAME: number = 1.3;

const Block: FC<BlockProps> = ({
  event,
  lane,
  lanes,
  before,
  after,
  checked,
  isTabStop,
  start,
  length,
  onPick,
}) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const { background, foreground } = eventColors[event.look ?? 'tint'];
  const from = Math.max(0, toMinutes(event.from) - start);
  const until = Math.min(length, toMinutes(event.until) - start);
  const heightOf = (minutes: number): number => (minutes / length) * COLUMN_HEIGHT;

  return (
    <View
      style={[
        styles.block,
        {
          top: heightOf(from - before),
          height: heightOf(before + until - from + after),
          start: `${(lane / lanes) * 100}%`,
          width: `${100 / lanes}%`,
        },
        checked && styles.front,
      ]}
    >
      <Choice
        role="radio"
        label={[
          event.title,
          formatDay(event.day, locale, { weekday: 'long' }),
          labels.range(formatTime(event.from, locale), formatTime(event.until, locale)),
        ].join(', ')}
        checked={checked}
        isTabStop={isTabStop}
        onPress={() => onPick(event.id)}
        style={[styles.touch, { paddingTop: heightOf(before), paddingBottom: heightOf(after) }]}
      >
        <View
          style={[
            styles.event,
            { backgroundColor: colors[background] },
            checked && [styles.ring, { outlineColor: colors.primary }],
          ]}
        >
          <Icon name={event.icon} color={foreground} />
        </View>
      </Choice>
    </View>
  );
};

const MemoBlock = memo(Block);

const Column: FC<ColumnProps> = ({ day, events, from, until, value, tabStop: stop, onPick }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();
  const start = toMinutes(from);
  const length = toMinutes(until) - start;
  const ofDay = events.filter((event) => event.day === day);
  const leastMinutes = (MIN_TOUCH_HEIGHT / COLUMN_HEIGHT) * length;

  return (
    <View
      style={[
        styles.column,
        place,
        { backgroundColor: colors.surface },
        value !== undefined && styles.front,
      ]}
    >
      {inLanes(ofDay).map((placed) => (
        <MemoBlock
          {...placed}
          {...touchArea(placed.event, ofDay, { from, until }, leastMinutes)}
          key={placed.event.id}
          checked={placed.event.id === value}
          isTabStop={placed.event.id === stop}
          start={start}
          length={length}
          onPick={onPick}
        />
      ))}
    </View>
  );
};

const MemoColumn = memo(Column);

const WeekView: FC<WeekViewProps> = ({
  start,
  events,
  value,
  onChange,
  from = '08:00',
  until = '21:00',
  today,
}) => {
  const { colors, corners } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const days = daysFrom(start, DAYS_IN_WEEK);
  const { names, largestScale, onLayout } = useColumnNames(
    days.map(weekdayOf),
    NAME_SIZE,
    LARGEST_NAME,
  );
  const pick = useStableHandler(onChange);
  const open = events.find(({ id }) => id === value);
  const shown = events.filter(({ day }) => days.includes(day)).map(({ id }) => ({ value: id }));
  const stop = tabStop(shown, value);

  return (
    <View style={styles.week}>
      <View onLayout={onLayout} style={styles.names}>
        {days.map((day, index) => {
          const color = day === today ? 'onTint' : 'ink';
          return (
            <View
              key={day}
              accessible
              aria-label={formatDay(day, locale, {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
              })}
              style={[styles.name, day === today && { backgroundColor: colors.tint }]}
            >
              <Text variant="small" color={color} maxFontSizeMultiplier={largestScale}>
                {names[index]}
              </Text>
              <Text weight="semibold" color={color} maxFontSizeMultiplier={1.4}>
                {dayOfMonth(day)}
              </Text>
            </View>
          );
        })}
      </View>
      <Group
        {...radioKeys}
        direction="row"
        equal
        role="radiogroup"
        aria-label={labels.range(
          formatDay(start, locale),
          formatDay(addDays(start, DAYS_IN_WEEK - 1), locale),
        )}
      >
        {days.map((day) => (
          <MemoColumn
            key={day}
            day={day}
            events={events}
            from={from}
            until={until}
            value={open?.day === day ? value : undefined}
            tabStop={stop}
            onPick={pick}
          />
        ))}
      </Group>
      {open !== undefined && (
        <View
          aria-live="polite"
          style={[styles.open, { borderRadius: corners.outer, backgroundColor: colors.surface }]}
        >
          <Icon name={open.icon} />
          <View style={styles.text}>
            <Text weight="semibold">{open.title}</Text>
            <Text variant="small" color="muted">
              {labels.joined([
                formatDay(open.day, locale, { weekday: 'long' }),
                labels.range(formatTime(open.from, locale), formatTime(open.until, locale)),
              ])}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  week: { gap: 6 },
  names: { flexDirection: 'row', gap: PART_GAP },
  name: { flex: 1, alignItems: 'center', borderRadius: 10, paddingVertical: 2 },
  column: { height: COLUMN_HEIGHT },
  block: { position: 'absolute' },
  front: { zIndex: 1 },
  touch: { flex: 1, paddingHorizontal: 3 },
  event: { flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 12 },
  // Thinner on a TV, where the ring of the remote goes around it.
  ring: Platform.isTV
    ? { outlineWidth: 2, outlineOffset: 1, outlineStyle: 'solid' }
    : { outlineWidth: 3, outlineOffset: 3, outlineStyle: 'solid' },
  open: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginTop: 8,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  text: { flex: 1 },
});

export { WeekView, type WeekEvent, type WeekViewProps };
