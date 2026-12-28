import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { formatSeconds } from '../media';
import { useLabels, useLocale } from '../theme';
import { type WholeScreenProps } from './BarePage';
import { DialNumber } from './DialNumber';
import { formatTenths, lapsOf, withLap, type StopwatchTime } from './laps';
import { started, stopped } from './runningTime';
import { usePassed } from './usePassed';
import { WatchIconButton } from './WatchIconButton';
import { WatchList } from './WatchList';
import { WatchPage } from './WatchPage';
import { WatchRow } from './WatchRow';
import { useWatchShape, watchRoom } from './watchShape';

interface WatchStopwatchProps extends WholeScreenProps {
  /** Starts as `{ passed: 0, laps: [] }`. Keep it in storage and it runs on without the app. */
  readonly value: StopwatchTime;
  readonly onChange: (value: StopwatchTime) => void;
}

/** How much of the last lap shows below the buttons. */
const PEEK: number = 26;

/** Tenths of a second would keep the screen busy, so they only show once it has stopped. */
const Passed: FC<Pick<WatchStopwatchProps, 'value'>> = ({ value }) => {
  const locale = useLocale();
  const seconds = usePassed(value);

  return (
    <DialNumber role="timer">
      {value.startedAt === undefined && value.passed > 0
        ? formatTenths(value.passed, locale)
        : formatSeconds(seconds, locale)}
    </DialNumber>
  );
};

const WatchStopwatch: FC<WatchStopwatchProps> = ({ value, onChange, onBack, round }) => {
  const labels = useLabels();
  const locale = useLocale();
  const shape = useWatchShape(round);
  const { side, end } = watchRoom(shape);
  const isRunning = value.startedAt !== undefined;
  const laps = lapsOf(value);

  return (
    <WatchPage
      shape={shape}
      onBack={onBack}
      contentStyle={{ paddingHorizontal: side, paddingBottom: laps.length > 0 ? end : 0 }}
    >
      <View style={[styles.watch, { minHeight: shape.height - (laps.length > 0 ? PEEK : 0) }]}>
        <Passed value={value} />
        <View style={styles.buttons}>
          {isRunning ? (
            <WatchIconButton
              icon="flag"
              label={labels.newLap}
              onPress={() => onChange(withLap(value, Date.now()))}
            />
          ) : (
            <WatchIconButton
              icon="refresh"
              label={labels.reset}
              disabled={value.passed === 0}
              onPress={() => onChange({ passed: 0, laps: [] })}
            />
          )}
          <WatchIconButton
            icon={isRunning ? 'pause' : 'play'}
            label={isRunning ? labels.pause : labels.start}
            variant="primary"
            onPress={() => onChange((isRunning ? stopped : started)(value, Date.now()))}
          />
        </View>
      </View>
      {laps.length > 0 && (
        <WatchList>
          {laps.map(({ number, seconds }) => (
            <WatchRow
              key={number}
              title={labels.lap(number)}
              value={formatTenths(seconds, locale)}
            />
          ))}
        </WatchList>
      )}
    </WatchPage>
  );
};

const styles = StyleSheet.create({
  watch: { alignItems: 'center', justifyContent: 'center', gap: 12 },
  buttons: { flexDirection: 'row', gap: 8 },
});

export { WatchStopwatch, type WatchStopwatchProps };
