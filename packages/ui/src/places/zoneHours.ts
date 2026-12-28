import { HOUR, minutesAhead, toMinutes, wallClock, type TimeRange, type WallClock } from '../dates';

type HourState = 'work' | 'awake' | 'asleep';

interface ZoneHour {
  /** Minutes since midnight there. */
  readonly minutes: number;
  readonly state: HourState;
}

const HOURS: number = 24;
const MINUTE: number = 60_000;

/** A range that ends before it starts runs past midnight. */
const isWithin = (minutes: number, { from, until }: TimeRange): boolean => {
  const [start, end] = [toMinutes(from), toMinutes(until)];
  return start <= end ? minutes >= start && minutes < end : minutes >= start || minutes < end;
};

/** The moment when the clock in `timeZone` shows this day and time. */
const momentOf = (time: WallClock, timeZone: string): number => {
  const correct = (guess: number): number =>
    guess - minutesAhead(wallClock(guess, timeZone), time) * MINUTE;
  // The first guess can be on the other side of a clock change, which the second one makes up for.
  return correct(correct(Date.parse(`${time.day}T00:00:00Z`) + time.minutes * MINUTE));
};

/** What the clock in `timeZone` shows at every hour of a day in the `home` time zone. */
const zoneHours = (
  day: string,
  home: string,
  timeZone: string,
  work: TimeRange,
  awake: TimeRange,
): readonly ZoneHour[] =>
  Array.from({ length: HOURS }, (_, hour) => {
    const { minutes } = wallClock(momentOf({ day, minutes: hour * HOUR }, home), timeZone);
    if (isWithin(minutes, work)) return { minutes, state: 'work' };
    return { minutes, state: isWithin(minutes, awake) ? 'awake' : 'asleep' };
  });

export { zoneHours, type HourState, type ZoneHour };
