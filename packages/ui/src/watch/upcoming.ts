import { DAY, minutesUntil, toMinutes, type AgendaEvent } from '../dates';
import { type Departure } from '../places';

const leavesAt = ({ time, expected = time }: Departure): string => expected;

/** Leaves out what has gone, which is anything that seems to be more than half a day away. */
const stillToLeave = (departures: readonly Departure[], now: string): readonly Departure[] =>
  departures.filter((departure) => minutesUntil(now, leavesAt(departure)) < DAY / 2);

/** After `from` also when it is past midnight. */
const endOf = ({ from, until }: AgendaEvent): number => toMinutes(until) + (until < from ? DAY : 0);

/** What is on now and what is still to come today, the first one first. */
const stillToCome = (events: readonly AgendaEvent[], now: string): readonly AgendaEvent[] =>
  events
    .filter((event) => endOf(event) > toMinutes(now))
    .sort((a, b) => toMinutes(a.from) - toMinutes(b.from));

export { leavesAt, stillToCome, stillToLeave };
