import { useEffect, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { useNumber, useStableHandler } from '../base';
import { formatSeconds } from '../media';
import { useLabels, useLocale } from '../theme';
import { type WholeScreenProps } from './BarePage';
import { DialNumber } from './DialNumber';
import { RoundButton } from './RoundButton';
import { started, stopped, type RunningTime } from './runningTime';
import { usePassed } from './usePassed';
import { WatchDial } from './WatchDial';
import { WatchIconButton } from './WatchIconButton';
import { WatchText } from './WatchText';

interface TimerTime extends RunningTime {
  /** In whole seconds. */
  readonly length: number;
}

interface WatchTimerProps extends WholeScreenProps {
  /** What it is for, such as "Rice". */
  readonly label: string;
  /** Starts as `{ length: 540, passed: 0 }`. Keep it in storage and it runs on without the app. */
  readonly value: TimerTime;
  readonly onChange: (value: TimerTime) => void;
  /**
   * Runs once no time is left, for a vibration. A watch that sleeps runs no code, so plan a
   * notification for that moment as well.
   */
  readonly onFinish?: () => void;
  /** For the button that puts a finished timer away. */
  readonly onClose: () => void;
}

const MINUTE: number = 60;

const WatchTimer: FC<WatchTimerProps> = ({
  label,
  value,
  onChange,
  onFinish,
  onClose,
  onBack,
  round,
}) => {
  const labels = useLabels();
  const locale = useLocale();
  const signed = useNumber({ signDisplay: 'always' });
  const left = value.length - usePassed(value, value.length);
  const isFinished = left === 0;
  const isRunning = value.startedAt !== undefined;

  const finish = useStableHandler((): void => onFinish?.());
  useEffect(() => {
    if (isFinished) finish();
  }, [isFinished, finish]);

  const addMinute = (): void =>
    onChange(
      isFinished
        ? { length: MINUTE, passed: 0, startedAt: Date.now() }
        : { ...value, length: value.length + MINUTE },
    );

  return (
    <WatchDial round={round} onBack={onBack} share={left / value.length}>
      <WatchText variant="small" color="muted" style={styles.label}>
        {isFinished ? labels.joined([label, labels.finished]) : label}
      </WatchText>
      <DialNumber
        role="timer"
        aria-label={labels.timeLeft(Math.floor(left / MINUTE), left % MINUTE)}
        color={isRunning ? 'ink' : 'muted'}
      >
        {formatSeconds(left, locale)}
      </DialNumber>
      <View style={styles.buttons}>
        <RoundButton label={labels.addMinute} onPress={addMinute}>
          {(color) => (
            <WatchText weight="semibold" color={color}>
              {signed(1)}
            </WatchText>
          )}
        </RoundButton>
        {isFinished ? (
          <WatchIconButton icon="check" label={labels.done} variant="primary" onPress={onClose} />
        ) : (
          <WatchIconButton
            icon={isRunning ? 'pause' : 'play'}
            label={isRunning ? labels.pause : labels.start}
            variant="primary"
            onPress={() => onChange((isRunning ? stopped : started)(value, Date.now()))}
          />
        )}
      </View>
    </WatchDial>
  );
};

const styles = StyleSheet.create({
  label: { textAlign: 'center' },
  buttons: { flexDirection: 'row', gap: 8, marginTop: 4 },
});

export { WatchTimer, type TimerTime, type WatchTimerProps };
