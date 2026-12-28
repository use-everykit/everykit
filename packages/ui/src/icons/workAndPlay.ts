import { type Drawing } from './types';

const workAndPlay = {
  briefcase: [
    { d: 'M8.5 7.5v-4h7v4' },
    {
      d: 'M6 7.5h12a3 3 0 0 1 3 3v7a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-7a3 3 0 0 1 3 -3Z',
      part: 'body',
    },
    { d: 'M3 13.5h18', part: 'detail', cap: 'square' },
    { d: 'M3 13.5h18', part: 'gap', width: 2.3, cap: 'square' },
    { d: 'M12 12.5v2.7', part: 'detail' },
  ],
  graduation: [
    { d: 'm12 5 9.2 4.5L12 14 2.8 9.5Z', part: 'body' },
    { d: 'M6.5 12.5v4c1.3 1.7 3.2 2.5 5.5 2.5s4.2-.8 5.5-2.5v-4M21.2 9.5V15' },
  ],
  puzzle: [
    { d: 'M3.5 8.5h4a2.5 2.5 0 1 1 4.7 0h3.8v4a2.5 2.5 0 1 1 0 4.7v3.3H3.5Z', part: 'body' },
  ],
  game: [
    {
      d: 'M8 6.5h8a4.7 4.7 0 0 1 4.6 3.8l.8 5a2.5 2.5 0 0 1-4.4 2L14.8 15H9.2L7 17.3a2.5 2.5 0 0 1-4.4-2l.8-5A4.7 4.7 0 0 1 8 6.5Z',
      part: 'body',
    },
    { d: 'M8.5 9.2v3.2M6.9 10.8h3.2', part: 'detail' },
    { d: 'M15.7 10.8v.01', part: 'detail', width: 2.6 },
  ],
  dice: [
    {
      d: 'M6.5 3.5h11a3 3 0 0 1 3 3v11a3 3 0 0 1 -3 3h-11a3 3 0 0 1 -3 -3v-11a3 3 0 0 1 3 -3Z',
      part: 'body',
    },
    {
      d: 'M8.3 8.3v.01M15.7 8.3v.01M12 12v.01M8.3 15.7v.01M15.7 15.7v.01',
      part: 'detail',
      width: 2.6,
    },
  ],
  trophy: [
    { d: 'M7 3.5h10V10a5 5 0 0 1-10 0Z', part: 'body' },
    {
      d: 'M7 5.5H3.5V7A3.5 3.5 0 0 0 7 10.5M17 5.5h3.5V7a3.5 3.5 0 0 1-3.5 3.5M12 15v5.5M7.5 20.5h9',
    },
  ],
  medal: [
    { d: 'M8.5 10.8 5 3.5h4.5L12 9l2.5-5.5H19l-3.5 7.3' },
    { d: 'M6.5 15a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0Z', part: 'body' },
    { d: 'M12 13v4', part: 'detail' },
  ],
  target: [
    { d: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z', part: 'body' },
    { d: 'M7.3 12a4.7 4.7 0 1 0 9.4 0a4.7 4.7 0 1 0 -9.4 0Z', part: 'detail' },
    { d: 'M12 12v.01', width: 2.8 },
  ],
  rocket: [
    { d: 'M12 18.7v3.1', transform: 'rotate(45 12 12)' },
    {
      d: 'M7.2 10.5 4.6 13.5v4.5l2.6-2.5M16.8 10.5l2.6 3v4.5l-2.6-2.5',
      part: 'body',
      transform: 'rotate(45 12 12)',
    },
    {
      d: 'M12 .3c3.4 2.7 4.8 6 4.8 9.7v5.5H7.2V10C7.2 6.3 8.6 3 12 .3Z',
      part: 'body',
      transform: 'rotate(45 12 12)',
    },
    {
      d: 'M10.3 8.7a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0Z',
      part: 'detail',
      transform: 'rotate(45 12 12)',
    },
  ],
  'lightbulb-on': [
    { d: 'M9.3 17.8c0-1.8-2.3-3-2.3-6a5 5 0 0 1 10 0c0 3-2.3 4.2-2.3 6Z', part: 'body' },
    { d: 'M10.3 21h3.4M12 2.8v1M4.7 5l.8.8M19.3 5l-.8.8M2.8 12h1M21.2 12h-1' },
  ],
  flask: [
    {
      d: 'M10 3.5v6L4.6 17.7a1.85 1.85 0 0 0 1.5 2.8h11.8a1.85 1.85 0 0 0 1.5-2.8L14 9.5v-6',
      part: 'body',
    },
    { d: 'M8.3 3.5h7.4' },
    { d: 'M6.7 14.8h10.6', part: 'detail' },
  ],
  atom: [
    { d: 'M1 12a11 4.3 0 1 0 22 0a11 4.3 0 1 0 -22 0Z', transform: 'rotate(45 12 12)' },
    { d: 'M1 12a11 4.3 0 1 0 22 0a11 4.3 0 1 0 -22 0Z', transform: 'rotate(-45 12 12)' },
    { d: 'M12 12v.01', width: 2.8 },
  ],
  magnet: [
    { d: 'M4.5 4.5h5V13a2.5 2.5 0 0 0 5 0V4.5h5V13a7.5 7.5 0 0 1-15 0Z', part: 'body' },
    { d: 'M4.5 9h5M14.5 9h5', part: 'detail' },
  ],
  anchor: [
    { d: 'M9.7 5.3a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0Z', part: 'body' },
    { d: 'M12 7.6v12.9M8 11.3h8M3.5 13.5c.3 4.3 3.7 7 8.5 7s8.2-2.7 8.5-7' },
  ],
  crown: [{ d: 'm3 7 5 4 4-6.7 4 6.7 5-4-2 10.5H5Z', part: 'body' }, { d: 'M5.5 20.8h13' }],
  diamond: [
    { d: 'M7 4.5h10L21.5 10 12 20.5 2.5 10Z', part: 'body' },
    { d: 'M3 10h18', part: 'detail' },
    { d: 'm8.7 10 3.3 8.5 3.3-8.5', part: 'detail', width: 1.4 },
  ],
  ball: [
    { d: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z', part: 'body' },
    { d: 'm12 8.3 3.5 2.6-1.3 4.1H9.8l-1.3-4.1Z', part: 'detail' },
    {
      d: 'M12 8.3V3.5M15.5 10.9 20 9.3M14.2 15l2.7 3.8M9.8 15l-2.7 3.8M8.5 10.9 4 9.3',
      part: 'detail',
    },
  ],
  racket: [
    {
      d: 'M6.3 6.5a5.7 7 0 1 0 11.4 0a5.7 7 0 1 0 -11.4 0Z',
      part: 'body',
      transform: 'rotate(45 12 12)',
    },
    { d: 'M12 .5v12M7.3 6.5h9.4', part: 'detail', width: 1.5, transform: 'rotate(45 12 12)' },
    { d: 'M12 13.5v9', width: 2.8, transform: 'rotate(45 12 12)' },
    { d: 'M5 5v.01', width: 3.4 },
  ],
  chess: [
    { d: 'M8.7 6.3a3.3 3.3 0 1 0 6.6 0a3.3 3.3 0 1 0 -6.6 0Z', part: 'body' },
    { d: 'M10 9.5c0 4-2.7 5.3-2.7 8h9.4c0-2.7-2.7-4-2.7-8Z', part: 'body' },
    { d: 'M8.5 9.6h7M5 20.7h14' },
  ],
  kite: [
    { d: 'M20.5 3.5 19 14.5 8 16 9.5 5Z', part: 'body' },
    { d: 'M19.5 4.5 9 15M9.5 5l9.5 9.5', part: 'detail' },
    { d: 'M8 16c-2.7.2-2 2.3-3.4 2.3-1 0-1.5.8-1.3 2.2' },
  ],
  robot: [
    { d: 'M12 8V4.5M2.5 12.5v3M21.5 12.5v3' },
    { d: 'M12 3.7v.01', width: 2.7 },
    {
      d: 'M8 8h8a3 3 0 0 1 3 3v6a3 3 0 0 1 -3 3h-8a3 3 0 0 1 -3 -3v-6a3 3 0 0 1 3 -3Z',
      part: 'body',
    },
    { d: 'M9.3 12.5v.01M14.7 12.5v.01', part: 'detail', width: 2.6 },
    { d: 'M9.7 16.5h4.6', part: 'detail' },
  ],
  sparkle: [
    {
      d: 'M10.5 4.5c1 5.3 2.7 7 8 8-5.3 1-7 2.7-8 8-1-5.3-2.7-7-8-8 5.3-1 7-2.7 8-8Z',
      part: 'body',
    },
    { d: 'M19 3v4.4M16.8 5.2h4.4' },
  ],
} as const satisfies Record<string, Drawing>;

export { workAndPlay };
