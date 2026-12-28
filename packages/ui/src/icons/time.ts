import { type Drawing } from './types';

const time = {
  calendar: [
    { d: 'M8 2.8v4M16 2.8v4' },
    {
      d: 'M6.5 4.8h11a3 3 0 0 1 3 3v9.7a3 3 0 0 1 -3 3h-11a3 3 0 0 1 -3 -3v-9.7a3 3 0 0 1 3 -3Z',
      part: 'body',
    },
    { d: 'M3.5 10h17', part: 'detail' },
    { d: 'M15.7 15.5v.01', part: 'detail', width: 3 },
  ],
  clock: [
    { d: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z', part: 'body' },
    { d: 'M12 6.8V12.3l3.5 2', part: 'detail' },
  ],
  hourglass: [
    {
      d: 'M7 3.5h10V7c0 2.3-3.6 3-3.6 5s3.6 2.7 3.6 5v3.5H7V17c0-2.3 3.6-3 3.6-5S7 9.3 7 7Z',
      part: 'body',
    },
    { d: 'M5 3.5h14M5 20.5h14' },
  ],
  stopwatch: [
    { d: 'M4.5 13.5a7.5 7.5 0 1 0 15 0a7.5 7.5 0 1 0 -15 0Z', part: 'body' },
    { d: 'M9.5 2.9h5M12 2.9V6M18.2 6.3l1.5 1.5' },
    { d: 'M12 9.5v4.3', part: 'detail' },
  ],
  history: [{ d: 'M3.8 4.5v5H9M4.2 9.5a8.5 8.5 0 1 1-.6 4M12 7.5V12.5l3.5 2' }],
  sunrise: [
    { d: 'M6.5 17a5.5 5.5 0 0 1 11 0Z', part: 'body' },
    { d: 'M2.8 17h18.4M7 20.7h10M12 8.3V3M9.2 5.8 12 3l2.8 2.8M4.7 9.7l1.3 1.3M19.3 9.7 18 11' },
  ],
  sunset: [
    { d: 'M6.5 17a5.5 5.5 0 0 1 11 0Z', part: 'body' },
    { d: 'M2.8 17h18.4M7 20.7h10M12 2.8V8M9.2 5.3 12 8.1l2.8-2.8M4.7 9.7l1.3 1.3M19.3 9.7 18 11' },
  ],
  moon: [{ d: 'M20.3 14.3A8.7 8.7 0 1 1 9.7 3.7a7.7 7.7 0 0 0 10.6 10.6Z', part: 'body' }],
  sun: [
    { d: 'M7.7 12a4.3 4.3 0 1 0 8.6 0a4.3 4.3 0 1 0 -8.6 0Z', part: 'body' },
    {
      d: 'M12 2.8v1.9M12 19.3v1.9M2.8 12h1.9M19.3 12h1.9M5.5 5.5l1.3 1.3M17.2 17.2l1.3 1.3M5.5 18.5l1.3-1.3M17.2 6.8l1.3-1.3',
    },
  ],
  'repeat-day': [
    { d: 'M8 2.8v4M16 2.8v4' },
    {
      d: 'M6.5 4.8h11a3 3 0 0 1 3 3v9.7a3 3 0 0 1 -3 3h-11a3 3 0 0 1 -3 -3v-9.7a3 3 0 0 1 3 -3Z',
      part: 'body',
    },
    { d: 'M3.5 10h17M15 14a3.2 3.2 0 1 0 .2 2.4M15.3 12.3v2.2h-2.2', part: 'detail', width: 1.7 },
  ],
} as const satisfies Record<string, Drawing>;

export { time };
