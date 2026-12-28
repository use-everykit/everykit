import { weekdaysFrom, type Weekday } from './day';
import { DAY, toMinutes, toTime, type TimeRange } from './time';

/** A day without ranges is closed. A break in the middle of a day makes two ranges. */
type WeekHours = Readonly<Record<Weekday, readonly TimeRange[]>>;

type OpenStatus =
  /** `until` is missing when it never closes. */
  | { readonly isOpen: true; readonly until?: string }
  | {
      readonly isOpen: false;
      readonly next?: { readonly weekday: Weekday; readonly time: string };
    };

interface Opening {
  readonly start: number;
  readonly end: number;
}

const WEEK: number = 7 * DAY;

/** When a range ends, in minutes since the midnight before it starts. */
const endOf = ({ from, until }: TimeRange): number =>
  toMinutes(until) + (toMinutes(until) <= toMinutes(from) ? DAY : 0);

/** Every opening in minutes since the week started, in order. Ones that touch become one. */
const openings = (hours: WeekHours, week: readonly Weekday[]): readonly Opening[] => {
  const all = week
    .flatMap((weekday, index) =>
      hours[weekday].map((range) => ({
        start: index * DAY + toMinutes(range.from),
        end: index * DAY + endOf(range),
      })),
    )
    .sort((a, b) => a.start - b.start);
  return all.reduce<Opening[]>((joined, opening) => {
    const last = joined.at(-1);
    if (last === undefined || opening.start > last.end) return [...joined, opening];
    return [...joined.slice(0, -1), { start: last.start, end: Math.max(last.end, opening.end) }];
  }, []);
};

/** Whether it is open on a weekday at a time, and when that changes. */
const openStatus = (hours: WeekHours, weekday: Weekday, time: string): OpenStatus => {
  // Starts a day early, for places still open since the evening before.
  const week = weekdaysFrom(weekday);
  const yesterday = week.at(-1) ?? weekday;
  const days = [yesterday, ...week.slice(0, -1)];
  const now = DAY + toMinutes(time);
  const all = openings(hours, days);

  const current = all.find(({ start, end }) => start <= now && now < end);
  if (current !== undefined) {
    const isEndless = current.end - current.start >= WEEK;
    return isEndless ? { isOpen: true } : { isOpen: true, until: toTime(current.end) };
  }

  const next = all.find(({ start }) => start > now) ?? all[0];
  if (next === undefined) return { isOpen: false };
  const nextDay = days[Math.floor((next.start % WEEK) / DAY)] ?? weekday;
  return { isOpen: false, next: { weekday: nextDay, time: toTime(next.start) } };
};

export { endOf, openStatus, type OpenStatus, type WeekHours };
