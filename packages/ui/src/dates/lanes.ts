import { toMinutes, type TimeRange } from './time';

interface Lane {
  readonly lane: number;
  /** How many share the width. */
  readonly lanes: number;
}

interface Placed<Event> extends Lane {
  readonly event: Event;
}

/** Puts events that overlap next to each other, each in the first lane that is free. */
const inLanes = <Event extends TimeRange>(events: readonly Event[]): readonly Placed<Event>[] => {
  const sorted = [...events].sort((a, b) => toMinutes(a.from) - toMinutes(b.from));
  const placed: Placed<Event>[] = [];
  let bunch: { readonly event: Event; readonly lane: number }[] = [];
  let ends: number[] = [];

  const finishBunch = (): void => {
    placed.push(...bunch.map((item) => ({ ...item, lanes: ends.length })));
    bunch = [];
    ends = [];
  };

  for (const event of sorted) {
    const start = toMinutes(event.from);
    if (ends.every((end) => end <= start)) finishBunch();
    const free = ends.findIndex((end) => end <= start);
    const lane = free === -1 ? ends.length : free;
    ends[lane] = toMinutes(event.until);
    bunch.push({ event, lane });
  }
  finishBunch();
  return placed;
};

export { inLanes, type Lane, type Placed };
