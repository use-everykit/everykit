import { useSyncExternalStore } from 'react';

const subscribe = (onChange: () => void): (() => void) => {
  const timer = setInterval(onChange, 250);
  return (): void => clearInterval(timer);
};

/** Whole seconds until a timestamp. Missing on the server, which has its own clock. */
const useSecondsUntil = (timestamp: number): number | undefined =>
  useSyncExternalStore<number | undefined>(
    subscribe,
    () => Math.max(0, Math.ceil((timestamp - Date.now()) / 1000)),
    () => undefined,
  );

export { useSecondsUntil };
