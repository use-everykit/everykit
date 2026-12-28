/**
 * Time that is read from the clock instead of counted, so that nothing is lost while the watch
 * sleeps or the app is closed. Starts as `{ passed: 0 }`.
 */
interface RunningTime {
  /** Seconds up to the last start. */
  readonly passed: number;
  /** A timestamp in milliseconds. Missing while the time stands still. */
  readonly startedAt?: number;
}

const SECOND: number = 1000;

/** In seconds, with the part of the last one. */
const passedAt = ({ passed, startedAt }: RunningTime, now: number): number =>
  startedAt === undefined ? passed : passed + Math.max(0, now - startedAt) / SECOND;

const started = <Time extends RunningTime>(time: Time, now: number): Time =>
  time.startedAt === undefined ? { ...time, startedAt: now } : time;

const stopped = <Time extends RunningTime>(
  time: Time,
  now: number,
): Omit<Time, 'startedAt'> & RunningTime => {
  const { startedAt: _, ...rest } = time;
  return { ...rest, passed: passedAt(time, now) };
};

export { passedAt, started, stopped, type RunningTime };
