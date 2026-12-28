import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text, useRoom } from '../base';
import { AxisText } from '../charts';
import { formatTime, HOUR, toMinutes, toTime } from '../dates';
import { useLabels, useLocale } from '../theme';
import { nightOf, type SleepSpan, type SleepStage } from './night';
import { SleepLane } from './SleepLane';

interface SleepStagesProps {
  /** One after the other, from falling asleep to getting up. */
  readonly stages: readonly SleepSpan[];
  /** When the first one began, such as 23:10. */
  readonly from: string;
}

const STAGES: readonly SleepStage[] = ['awake', 'dreams', 'light', 'deep'];
const STACK_BELOW: number = 260;

const SleepStages: FC<SleepStagesProps> = ({ stages, from }) => {
  const labels = useLabels();
  const locale = useLocale();
  const { room, onLayout } = useRoom();
  const isStacked = room < STACK_BELOW;
  const { length, asleep, lanes } = nightOf(stages);
  const { awake } = lanes;
  const start = toMinutes(from);

  const duration = (minutes: number): string =>
    labels.durationOf(Math.floor(minutes / HOUR), minutes % HOUR);

  return (
    <View onLayout={onLayout} style={styles.night}>
      <View>
        <Text variant="title">{labels.asleepFor(Math.floor(asleep / HOUR), asleep % HOUR)}</Text>
        <Text>
          {labels.awakeTimes(
            awake.blocks.length,
            Math.floor(awake.total / HOUR),
            awake.total % HOUR,
          )}
        </Text>
      </View>
      <View>
        {STAGES.map((stage) => (
          <View
            key={stage}
            accessible
            role="img"
            aria-label={`${labels.sleepStages[stage]}, ${duration(lanes[stage].total)}`}
            style={isStacked ? styles.stacked : styles.row}
          >
            <View style={isStacked ? styles.nameAbove : styles.name}>
              <Text>{labels.sleepStages[stage]}</Text>
              <Text variant="small" color="muted">
                {duration(lanes[stage].total)}
              </Text>
            </View>
            <SleepLane stage={stage} blocks={lanes[stage].blocks} length={length} />
          </View>
        ))}
        <View style={[styles.times, !isStacked && styles.besideNames]}>
          {[0, length / 2, length].map((minutes, index) => (
            <AxisText key={index}>
              {formatTime(toTime(start + Math.round(minutes)), locale)}
            </AxisText>
          ))}
        </View>
      </View>
    </View>
  );
};

const NAME_WIDTH: number = 96;
const GAP: number = 12;

const styles = StyleSheet.create({
  night: { gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: GAP, marginBottom: 3 },
  stacked: { gap: 4, marginBottom: 10 },
  name: { width: NAME_WIDTH },
  nameAbove: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', columnGap: 10 },
  times: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 6 },
  besideNames: { marginStart: NAME_WIDTH + GAP },
});

const MemoSleepStages = memo(SleepStages);

export { MemoSleepStages as SleepStages, type SleepStagesProps };
