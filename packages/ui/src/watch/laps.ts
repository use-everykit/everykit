import { decimalSeparator, localizeDigits } from '../base';
import { formatSeconds } from '../media';
import { passedAt, type RunningTime } from './runningTime';

interface StopwatchTime extends RunningTime {
  /** How many seconds had passed at the end of each lap. */
  readonly laps: readonly number[];
}

interface Lap {
  /** From 1. */
  readonly number: number;
  readonly seconds: number;
}

const withLap = (time: StopwatchTime, now: number): StopwatchTime => ({
  ...time,
  laps: [...time.laps, passedAt(time, now)],
});

/** The last one first. */
const lapsOf = ({ laps }: StopwatchTime): readonly Lap[] =>
  laps
    .map((end, index) => ({ number: index + 1, seconds: end - (laps[index - 1] ?? 0) }))
    .reverse();

/** Such as 1:02.4. */
const formatTenths = (seconds: number, locale: string): string => {
  const tenths = Math.round(seconds * 10);
  const tenth = localizeDigits(String(tenths % 10), locale);
  return `${formatSeconds(tenths / 10, locale)}${decimalSeparator(locale)}${tenth}`;
};

export { formatTenths, lapsOf, withLap, type Lap, type StopwatchTime };
