import { useSyncExternalStore } from 'react';
import { AppState } from 'react-native';

import { passedAt, type RunningTime } from './runningTime';

const CHECK_EVERY: number = 200;

const followClock = (time: RunningTime, limit: number, onChange: () => void): (() => void) => {
  const timer = setInterval(() => {
    onChange();
    if (passedAt(time, Date.now()) >= limit) clearInterval(timer);
  }, CHECK_EVERY);
  // Timers stand still while the watch sleeps.
  const waking = AppState.addEventListener('change', onChange);
  return (): void => {
    clearInterval(timer);
    waking.remove();
  };
};

const standStill = (): (() => void) => () => undefined;

/** Whole seconds, up to `limit`. Renders once a second at the most. */
const usePassed = (time: RunningTime, limit: number = Infinity): number =>
  useSyncExternalStore<number>(
    time.startedAt === undefined
      ? standStill
      : (onChange): (() => void) => followClock(time, limit, onChange),
    () => Math.min(limit, Math.floor(passedAt(time, Date.now()))),
    () => Math.min(limit, Math.floor(time.passed)),
  );

export { usePassed };
