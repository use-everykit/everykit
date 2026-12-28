import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { formatTime, HOUR, minutesUntil, toMinutes, type AgendaEvent } from '../dates';
import { useLabels, useLocale, useTheme } from '../theme';
import { stillToCome } from './upcoming';
import { useRowStyle } from './useRowStyle';
import { useTimeOfDay } from './useTimeOfDay';
import { WatchList } from './WatchList';
import { WatchRow } from './WatchRow';
import { WatchText } from './WatchText';

interface WatchCalendarProps {
  /** The events of today, in any order. */
  readonly events: readonly AgendaEvent[];
  /** Such as `14:20`. Follows the clock of the watch when left out. */
  readonly now?: string;
}

interface NextProps {
  readonly event: AgendaEvent;
  readonly now: string;
}

const Next: FC<NextProps> = ({ event: { title, from, until }, now }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const row = useRowStyle();
  const isOn = toMinutes(from) <= toMinutes(now);
  const wait = minutesUntil(now, from);

  return (
    <View accessible style={[row, styles.next, { backgroundColor: colors.primary }]}>
      <WatchText variant="small" weight="semibold" color="onPrimary">
        {isOn ? labels.now : labels.inTime(Math.floor(wait / HOUR), wait % HOUR)}
      </WatchText>
      <WatchText variant="title" role="none" color="onPrimary">
        {title}
      </WatchText>
      <WatchText variant="small" color="onPrimary">
        {labels.range(formatTime(from, locale), formatTime(until, locale))}
      </WatchText>
    </View>
  );
};

/** What is on now or next, with the rest of today below. Goes in a `WatchScreen`. */
const WatchCalendar: FC<WatchCalendarProps> = ({ events, now: given }) => {
  const labels = useLabels();
  const locale = useLocale();
  const now = useTimeOfDay(given);
  if (now === undefined) return null;
  const [next, ...later] = stillToCome(events, now);

  if (next === undefined) {
    return (
      <WatchText style={styles.nothing}>
        {events.length === 0 ? labels.nothingPlanned : labels.nothingLeftToday}
      </WatchText>
    );
  }
  return (
    <WatchList>
      <Next event={next} now={now} />
      {later.map(({ id, title, from }) => (
        <WatchRow key={id} title={title} detail={formatTime(from, locale)} />
      ))}
    </WatchList>
  );
};

const styles = StyleSheet.create({
  next: { flexDirection: 'column', alignItems: 'flex-start', gap: 2, paddingVertical: 12 },
  nothing: { textAlign: 'center' },
});

export { WatchCalendar, type WatchCalendarProps };
