import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { formatTime, HOUR, toMinutes, toTime } from '../dates';
import { nightOf, SleepLane, type SleepSpan, type SleepStage } from '../health';
import { useLabels, useLocale } from '../theme';
import { WatchText } from './WatchText';

interface WatchSleepProps {
  /** One after the other, from falling asleep to getting up. */
  readonly stages: readonly SleepSpan[];
  /** When the first one began, such as 23:10. */
  readonly from: string;
}

const STAGES: readonly SleepStage[] = ['deep', 'light', 'dreams', 'awake'];

/** One night. Goes inside a `WatchScreen`. */
const WatchSleep: FC<WatchSleepProps> = ({ stages, from }) => {
  const labels = useLabels();
  const locale = useLocale();
  const { length, asleep, lanes } = nightOf(stages);
  const until = toTime(toMinutes(from) + length);

  const duration = (minutes: number): string =>
    labels.durationOf(Math.floor(minutes / HOUR), minutes % HOUR);

  return (
    <View style={styles.night}>
      <View>
        <WatchText variant="title" style={styles.centered}>
          {labels.asleepFor(Math.floor(asleep / HOUR), asleep % HOUR)}
        </WatchText>
        <WatchText variant="small" color="muted" style={styles.centered}>
          {labels.range(formatTime(from, locale), formatTime(until, locale))}
        </WatchText>
      </View>
      {STAGES.map((stage) => (
        <View
          key={stage}
          accessible
          role="img"
          aria-label={labels.joined([labels.sleepStages[stage], duration(lanes[stage].total)])}
          style={styles.stage}
        >
          <View style={styles.names}>
            <WatchText variant="small">{labels.sleepStages[stage]}</WatchText>
            <WatchText variant="small" weight="semibold">
              {duration(lanes[stage].total)}
            </WatchText>
          </View>
          <SleepLane isLow stage={stage} blocks={lanes[stage].blocks} length={length} />
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  night: { gap: 8 },
  centered: { textAlign: 'center' },
  stage: { gap: 3 },
  names: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    columnGap: 6,
    paddingHorizontal: 4,
  },
});

const MemoWatchSleep = memo(WatchSleep);

export { MemoWatchSleep as WatchSleep, type WatchSleepProps };
