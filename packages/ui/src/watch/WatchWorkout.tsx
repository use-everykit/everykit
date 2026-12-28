import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Icon, type IconName } from '../icons';
import { formatSeconds } from '../media';
import { useLabels, useLocale } from '../theme';
import { type WholeScreenProps } from './BarePage';
import { DialNumber } from './DialNumber';
import { HeartZones, type HeartRate } from './HeartZones';
import { started, stopped, type RunningTime } from './runningTime';
import { usePassed } from './usePassed';
import { WatchIconButton } from './WatchIconButton';
import { WatchPage } from './WatchPage';
import { edgeAt, useWatchShape } from './watchShape';
import { WatchText } from './WatchText';

interface WatchWorkoutProps extends WholeScreenProps {
  readonly icon?: IconName;
  /** The number that matters most, such as "5.42". */
  readonly title: string;
  /** What it counts, such as "km, 5:38 each". */
  readonly detail: string;
  readonly heart?: HeartRate;
  /** How long it has taken. Starts as `{ passed: 0, startedAt: Date.now() }`. */
  readonly value: RunningTime;
  /** Runs when it is paused and when it goes on. */
  readonly onChange: (value: RunningTime) => void;
  /** Ask with a `WatchDialog` first, as wet sleeves press buttons too. */
  readonly onEnd: () => void;
}

const TOP: number = 9;
/** Where the bar of the heart rate is, a little below the middle. */
const BAR_DEPTH: number = 52;

const Passed: FC<Pick<WatchWorkoutProps, 'value'> & { readonly icon: IconName }> = ({
  value,
  icon,
}) => {
  const locale = useLocale();
  const seconds = usePassed(value);
  const isRunning = value.startedAt !== undefined;

  return (
    <View style={styles.time}>
      <Icon name={isRunning ? icon : 'pause'} size={16} color="primary" />
      <WatchText role="timer" variant="small" weight="semibold" color="primary">
        {formatSeconds(seconds, locale)}
      </WatchText>
    </View>
  );
};

const WatchWorkout: FC<WatchWorkoutProps> = ({
  icon = 'run',
  title,
  detail,
  heart,
  value,
  onChange,
  onEnd,
  onBack,
  round,
}) => {
  const labels = useLabels();
  const shape = useWatchShape(round);
  const isRunning = value.startedAt !== undefined;

  return (
    <WatchPage
      shape={shape}
      onBack={onBack}
      contentStyle={[
        styles.page,
        { paddingHorizontal: shape.isRound ? edgeAt(shape.width, BAR_DEPTH) : 12 },
      ]}
    >
      <Passed value={value} icon={icon} />
      <View>
        <DialNumber style={styles.title}>{title}</DialNumber>
        <WatchText variant="small" style={styles.detail}>
          {detail}
        </WatchText>
      </View>
      {heart !== undefined && <HeartZones {...heart} />}
      <View style={styles.buttons}>
        <WatchIconButton icon="stop" label={labels.endWorkout} variant="danger" onPress={onEnd} />
        <WatchIconButton
          icon={isRunning ? 'pause' : 'play'}
          label={isRunning ? labels.pause : labels.resume}
          variant="primary"
          onPress={() => onChange((isRunning ? stopped : started)(value, Date.now()))}
        />
      </View>
    </WatchPage>
  );
};

const styles = StyleSheet.create({
  page: {
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: TOP,
    paddingBottom: 9,
  },
  time: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  title: { lineHeight: 42 },
  detail: { textAlign: 'center' },
  buttons: { flexDirection: 'row', gap: 6 },
});

export { WatchWorkout, type WatchWorkoutProps };
