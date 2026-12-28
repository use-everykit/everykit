import { useEffect, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { useNumber, useStableHandler } from '../base';
import { useLabels } from '../theme';
import { type WholeScreenProps } from './BarePage';
import { breathAt, breathLength, type BreathPace, type BreathStep } from './breathing';
import { DialNumber } from './DialNumber';
import { started, stopped, type RunningTime } from './runningTime';
import { usePassed } from './usePassed';
import { WatchDial } from './WatchDial';
import { WatchIconButton } from './WatchIconButton';
import { WatchText } from './WatchText';

interface WatchBreathingProps extends WholeScreenProps {
  readonly pace: BreathPace;
  /** How many breaths to take. */
  readonly count: number;
  /** Starts as `{ passed: 0 }`. */
  readonly value: RunningTime;
  readonly onChange: (value: RunningTime) => void;
  /** Runs when a step begins, for a vibration to follow with closed eyes. */
  readonly onStep?: (step: BreathStep) => void;
}

/** Counts along with slow breaths. The ring fills and empties like the lungs, second by second. */
const WatchBreathing: FC<WatchBreathingProps> = ({
  pace,
  count,
  value,
  onChange,
  onStep,
  onBack,
  round,
}) => {
  const labels = useLabels();
  const number = useNumber();
  const length = count * breathLength(pace);
  const passed = usePassed(value, length);
  const isFinished = passed === length;
  const isRunning = value.startedAt !== undefined && !isFinished;
  const hasBegun = isRunning || passed > 0;
  const breath = breathAt(pace, passed);
  const step = isRunning ? breath.step : undefined;

  const say = useStableHandler((next: BreathStep): void => onStep?.(next));
  useEffect(() => {
    if (step !== undefined) say(step);
  }, [step, say]);

  const press = (): void => {
    const now = Date.now();
    if (isFinished) onChange({ passed: 0, startedAt: now });
    else onChange((isRunning ? stopped : started)(value, now));
  };

  return (
    <WatchDial round={round} onBack={onBack} share={isFinished ? 1 : hasBegun ? breath.filled : 0}>
      <WatchText variant="title" aria-live="polite" style={styles.step}>
        {isFinished ? labels.finished : labels.breaths[breath.step]}
      </WatchText>
      <View style={styles.count}>
        <DialNumber aria-hidden color={isRunning ? 'ink' : 'muted'}>
          {number(isFinished ? count : breath.left)}
        </DialNumber>
        {!isFinished && (
          <WatchText variant="small" color="muted">
            {labels.outOf(breath.round, count)}
          </WatchText>
        )}
      </View>
      <WatchIconButton
        icon={isRunning ? 'pause' : 'play'}
        label={isRunning ? labels.pause : labels.start}
        variant="primary"
        onPress={press}
      />
    </WatchDial>
  );
};

const styles = StyleSheet.create({
  step: { textAlign: 'center' },
  count: { alignItems: 'center', marginBottom: 4 },
});

export { WatchBreathing, type WatchBreathingProps };
