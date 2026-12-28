import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { formatTime, HOUR, minutesUntil } from '../dates';
import { departureNews, type Departure } from '../places';
import { useLabels, useLocale } from '../theme';
import { DialNumber } from './DialNumber';
import { leavesAt, stillToLeave } from './upcoming';
import { useTimeOfDay } from './useTimeOfDay';
import { WatchList } from './WatchList';
import { WatchRow } from './WatchRow';
import { WatchText } from './WatchText';

interface WatchDepartureProps {
  /** In the order they leave. */
  readonly departures: readonly Departure[];
  /** Such as `14:20`. Follows the clock of the watch when left out. */
  readonly now?: string;
}

interface NextProps {
  readonly departure: Departure;
  readonly now: string;
}

const Next: FC<NextProps> = ({ departure, now }) => {
  const labels = useLabels();
  const locale = useLocale();
  const { to, track, isCancelled = false, hasNewTrack = false } = departure;
  const minutes = minutesUntil(now, leavesAt(departure));
  const time = formatTime(leavesAt(departure), locale);
  const news = departureNews(departure, labels);
  const isBad = isCancelled || departure.expected !== undefined;
  const wait = minutes === 0 ? labels.now : labels.durationOf(0, minutes);

  return (
    <View accessible style={styles.next}>
      <WatchText weight="semibold" style={styles.text}>
        {to}
      </WatchText>
      <DialNumber
        role="none"
        color={isCancelled ? 'muted' : 'primary'}
        style={isCancelled && styles.struck}
      >
        {isCancelled || minutes >= HOUR ? time : wait}
      </DialNumber>
      <WatchText weight="semibold" color={hasNewTrack ? 'accent' : 'ink'} style={styles.text}>
        {labels.joined([
          ...(minutes < HOUR && !isCancelled ? [time] : []),
          ...(track === undefined || isCancelled ? [] : [labels.track(track)]),
        ])}
      </WatchText>
      {news !== undefined && (
        <WatchText variant="small" color={isBad ? 'bad' : 'muted'} style={styles.text}>
          {news}
        </WatchText>
      )}
    </View>
  );
};

/** How long until the next bus or train, with the later ones below. Goes in a `WatchScreen`. */
const WatchDeparture: FC<WatchDepartureProps> = ({ departures, now: given }) => {
  const labels = useLabels();
  const locale = useLocale();
  const now = useTimeOfDay(given);
  if (now === undefined) return null;
  const [next, ...later] = stillToLeave(departures, now);

  if (next === undefined) {
    return <WatchText style={styles.text}>{labels.noDepartures}</WatchText>;
  }
  return (
    <>
      <Next departure={next} now={now} />
      {later.length > 0 && (
        <WatchList title={labels.later}>
          {later.map((departure) => {
            const news = departureNews(departure, labels);
            return (
              <WatchRow
                key={departure.id}
                title={departure.to}
                {...(news !== undefined && { detail: news })}
                value={formatTime(leavesAt(departure), locale)}
              />
            );
          })}
        </WatchList>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  next: { alignItems: 'center' },
  text: { textAlign: 'center' },
  struck: { textDecorationLine: 'line-through' },
});

export { WatchDeparture, type WatchDepartureProps };
