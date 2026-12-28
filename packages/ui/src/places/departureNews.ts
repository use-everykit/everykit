import { minutesUntil } from '../dates';
import { type Labels } from '../theme';

interface Departure {
  readonly id: string;
  /** On the timetable. */
  readonly time: string;
  /** Set when it leaves later than that. */
  readonly expected?: string;
  readonly to: string;
  /** Such as "Stops at Zwolle". News about the train takes its place. */
  readonly detail?: string;
  readonly track?: string;
  readonly hasNewTrack?: boolean;
  readonly isCancelled?: boolean;
}

/** What travellers have to know, or the detail when all goes to plan. */
const departureNews = (departure: Departure, labels: Labels): string | undefined => {
  if (departure.isCancelled === true) return labels.notRunning;
  if (departure.expected !== undefined) {
    return labels.minutesLate(minutesUntil(departure.time, departure.expected));
  }
  return departure.hasNewTrack === true ? labels.trackChanged : departure.detail;
};

export { departureNews, type Departure };
