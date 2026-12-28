import { dateFormatter } from '../base';
import { daysBetween, makeDay } from './day';
import { DAY, HOUR } from './time';

/** What a clock on the wall of some place shows. */
interface WallClock {
  readonly day: string;
  /** Since midnight. */
  readonly minutes: number;
}

/** `timeZone` is a name such as `Asia/Tokyo`. Without one it is the clock of the device. */
const wallClock = (timestamp: number, timeZone?: string): WallClock => {
  const written = dateFormatter('en-GB', {
    ...(timeZone !== undefined && { timeZone }),
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(timestamp);
  const [date = 0, month = 0, year = 0, hour = 0, minute = 0] = (written.match(/\d+/g) ?? []).map(
    Number,
  );
  return { day: makeDay(year, month, date), minutes: hour * HOUR + minute };
};

/** How many minutes `there` is ahead of `here`. Negative when it is behind. */
const minutesAhead = (there: WallClock, here: WallClock): number =>
  daysBetween(here.day, there.day) * DAY + there.minutes - here.minutes;

export { minutesAhead, wallClock, type WallClock };
