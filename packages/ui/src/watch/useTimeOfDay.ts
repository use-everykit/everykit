import { toTime, useMinute, wallClock } from '../dates';

/** Such as `14:20`, or `given` when set. Missing on the server, which has its own clock. */
const useTimeOfDay = (given: string | undefined): string | undefined => {
  const minute = useMinute();
  if (given !== undefined || minute === undefined) return given;
  return toTime(wallClock(minute).minutes);
};

export { useTimeOfDay };
