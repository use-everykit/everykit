import { twoDigits } from './day';

interface TimeRange {
  readonly from: string;
  /** Earlier than `from` when it runs past midnight. */
  readonly until: string;
}

const HOUR: number = 60;
const DAY: number = 24 * HOUR;

/** Minutes since midnight. */
const toMinutes = (time: string): number => {
  const [hours, minutes] = time.split(':').map(Number);
  return (hours ?? 0) * HOUR + (minutes ?? 0);
};

/** Wraps around midnight in both directions. */
const toTime = (minutes: number): string => {
  const inDay = ((minutes % DAY) + DAY) % DAY;
  return `${twoDigits(Math.floor(inDay / HOUR))}:${twoDigits(inDay % HOUR)}`;
};

/** Minutes from one time to the next time the clock shows the other one. */
const minutesUntil = (from: string, until: string): number =>
  (toMinutes(until) - toMinutes(from) + DAY) % DAY;

export { DAY, HOUR, minutesUntil, toMinutes, toTime, type TimeRange };
