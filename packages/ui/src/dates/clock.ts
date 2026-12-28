import { useSyncExternalStore } from 'react';

import { localDay, twoDigits } from './day';

const CHECK_EVERY: number = 5000;
const MINUTE: number = 60_000;

const subscribe = (onChange: () => void): (() => void) => {
  const timer = setInterval(onChange, CHECK_EVERY);
  return (): void => clearInterval(timer);
};

const nothing = (): undefined => undefined;

/** Today on this device, or `given` when set. Missing on the server, which has its own clock. */
const useToday = (given: string | undefined): string | undefined => {
  const today = useSyncExternalStore<string | undefined>(
    subscribe,
    () => localDay(new Date()),
    nothing,
  );
  return given ?? today;
};

/** The day and time on this device, such as `2027-01-15T14:20`, or `given` when set. */
const useNow = (given: string | undefined): string | undefined => {
  const now = useSyncExternalStore<string | undefined>(
    subscribe,
    () => {
      const date = new Date();
      return `${localDay(date)}T${twoDigits(date.getHours())}:${twoDigits(date.getMinutes())}`;
    },
    nothing,
  );
  return given ?? now;
};

/** The start of the current minute, as a timestamp. Missing on the server. */
const useMinute = (): number | undefined =>
  useSyncExternalStore<number | undefined>(
    subscribe,
    () => Math.floor(Date.now() / MINUTE) * MINUTE,
    nothing,
  );

export { MINUTE, useMinute, useNow, useToday };
