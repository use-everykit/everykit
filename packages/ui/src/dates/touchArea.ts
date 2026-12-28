import { toMinutes, type TimeRange } from './time';

/** How far the area that can be pressed reaches past the event itself, in minutes. */
interface TouchArea {
  readonly before: number;
  readonly after: number;
}

/** Makes a short event easier to press, halfway into the free time around it at the most. */
const touchArea = (
  event: TimeRange,
  others: readonly TimeRange[],
  day: TimeRange,
  least: number,
): TouchArea => {
  const from = toMinutes(event.from);
  const until = toMinutes(event.until);
  const freeFrom = Math.max(
    2 * toMinutes(day.from) - from,
    ...others.map((other) => toMinutes(other.until)).filter((end) => end <= from),
  );
  const freeUntil = Math.min(
    2 * toMinutes(day.until) - until,
    ...others.map((other) => toMinutes(other.from)).filter((start) => start >= until),
  );
  const mostBefore = Math.max(0, (from - freeFrom) / 2);
  const mostAfter = Math.max(0, (freeUntil - until) / 2);
  const missing = Math.max(0, least - (until - from));
  const after = Math.min(mostAfter, Math.max(missing / 2, missing - mostBefore));
  return { before: Math.min(mostBefore, missing - after), after };
};

export { touchArea, type TouchArea };
