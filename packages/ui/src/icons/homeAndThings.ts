import { type Drawing } from './types';

const homeAndThings = {
  lamp: [{ d: 'M8 3.5h8l3.5 8.5h-15Z', part: 'body' }, { d: 'M12 12v8.5M8 20.5h8M16 12v3' }],
  plug: [
    { d: 'M8.8 3v5M15.2 3v5M12 17.5V21' },
    { d: 'M5.5 8h13v3a6.5 6.5 0 0 1-13 0Z', part: 'body' },
  ],
  'washing-machine': [
    {
      d: 'M7 3h10a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-10a3 3 0 0 1 -3 -3v-12a3 3 0 0 1 3 -3Z',
      part: 'body',
    },
    { d: 'M8 13.7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z', part: 'detail' },
    { d: 'M7.7 6.7v.01', part: 'detail', width: 2.3 },
    { d: 'M12 6.7h4.3', part: 'detail' },
  ],
  fridge: [
    {
      d: 'M9 3h6a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-6a3 3 0 0 1 -3 -3v-12a3 3 0 0 1 3 -3Z',
      part: 'body',
    },
    { d: 'M6 9.7h12', part: 'detail', cap: 'square' },
    { d: 'M6 9.7h12', part: 'gap', width: 2.3, cap: 'square' },
    { d: 'M9.5 13v2.7M9.5 6v.5', part: 'detail' },
  ],
  sofa: [
    { d: 'M6 9V7.5A2.5 2.5 0 0 1 8.5 5h7A2.5 2.5 0 0 1 18 7.5V9M6 19v1.5M18 19v1.5' },
    {
      d: 'M8.5 5h7A2.5 2.5 0 0 1 18 7.5v.7c-1.7.4-3 1.8-3 3.8H9c0-2-1.3-3.4-3-3.8v-.7A2.5 2.5 0 0 1 8.5 5Z',
      part: 'fill',
    },
    {
      d: 'M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v4a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Z',
      part: 'body',
    },
  ],
  door: [
    { d: 'M6 20.5v-14a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v14Z', part: 'body' },
    { d: 'M3 20.5h18' },
    { d: 'M14.3 12.5v.01', part: 'detail', width: 2.6 },
  ],
  window: [
    { d: 'M5 20.5v-14a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v14Z', part: 'body' },
    { d: 'M12 3.5v17M5 12h14', part: 'detail', cap: 'square' },
    { d: 'M12 3.5v17M5 12h14', part: 'gap', width: 2.3, cap: 'square' },
    { d: 'M3 20.5h18' },
  ],
  shower: [
    { d: 'M3.8 20.5v-13a4 4 0 0 1 8.2 0V9' },
    { d: 'M7.5 13.5a4.5 4.5 0 0 1 9 0Z', part: 'body' },
    { d: 'M8.5 17v.01M12 17v.01M15.5 17v.01M8.5 20.5v.01M12 20.5v.01M15.5 20.5v.01', width: 2.1 },
  ],
  toilet: [
    { d: 'M4.5 3.5h5v7h-5Z', part: 'body' },
    { d: 'M4.5 10.5h15.5c0 3.7-2.3 6-5.5 6.5v3.5h-7V17C5.5 16 4.5 13.7 4.5 10.5Z', part: 'body' },
    { d: 'M4.5 10.5H20', part: 'detail', cap: 'square' },
    { d: 'M4.5 10.5H20', part: 'gap', width: 2.3, cap: 'square' },
  ],
  'robot-vacuum': [
    { d: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z', part: 'body' },
    { d: 'M3.8 8.5h16.4', part: 'detail' },
    { d: 'M10 14a2 2 0 1 0 4 0a2 2 0 1 0 -4 0Z', part: 'detail' },
  ],
  speaker: [
    {
      d: 'M9 3h6a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-6a3 3 0 0 1 -3 -3v-12a3 3 0 0 1 3 -3Z',
      part: 'body',
    },
    { d: 'M9.1 14.5a2.9 2.9 0 1 0 5.8 0a2.9 2.9 0 1 0 -5.8 0Z', part: 'detail' },
    { d: 'M12 7.3v.01', part: 'detail', width: 2.6 },
  ],
  router: [
    { d: 'M6.5 13.5V6M17.5 13.5V6M9.5 7.7a3.6 3.6 0 0 1 5 0' },
    { d: 'M12 10.7v.01', width: 2.3 },
    {
      d: 'M6 13.5h12a3 3 0 0 1 3 3v1a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-1a3 3 0 0 1 3 -3Z',
      part: 'body',
    },
    { d: 'M7.5 17v.01M11 17v.01', part: 'detail', width: 2.2 },
  ],
  battery: [
    {
      d: 'M5.5 6.5h10.5a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3h-10.5a3 3 0 0 1 -3 -3v-5a3 3 0 0 1 3 -3Z',
      part: 'body',
    },
    { d: 'M21.8 10.5v3' },
    { d: 'M6.7 10.3v3.4M10.7 10.3v3.4M14.7 10.3v3.4', part: 'detail' },
  ],
  bulb: [
    { d: 'M8.5 17c0-2.2-3-3.3-3-7.2a6.5 6.5 0 0 1 13 0c0 3.9-3 5-3 7.2Z', part: 'body' },
    { d: 'M9.5 20.7h5' },
  ],
  tree: [
    { d: 'm12 2.8 5 6h-2.3l4.3 5h-2.3l3.8 4.7h-17l3.8-4.7H5l4.3-5H7Z', part: 'body' },
    { d: 'M12 18.5v2.7' },
  ],
  flower: [
    {
      d: 'M10.06 5.93a2.5 2.5 0 1 1 3.88 0 2.5 2.5 0 1 1 1.2 3.69A2.5 2.5 0 1 1 12 11.9a2.5 2.5 0 1 1-3.14-2.28 2.5 2.5 0 1 1 1.2-3.69Z',
      part: 'body',
    },
    { d: 'M12 8.6v.01', part: 'detail', width: 2.8 },
    { d: 'M12 14v7M12 20.5c0-2.6 1.7-4 5-4' },
  ],
  paw: [
    {
      d: 'M12 11.3c2.9 0 5.5 3 5.5 5.8 0 1.9-1.2 3.1-3 3.1-1 0-1.5-.5-2.5-.5s-1.5.5-2.5.5c-1.8 0-3-1.2-3-3.1 0-2.8 2.6-5.8 5.5-5.8Z',
      part: 'body',
    },
    { d: 'M3.1 11a1.4 1.9 0 1 0 2.8 0a1.4 1.9 0 1 0 -2.8 0Z', part: 'body' },
    { d: 'M7.4 5.9a1.6 2.2 0 1 0 3.2 0a1.6 2.2 0 1 0 -3.2 0Z', part: 'body' },
    { d: 'M13.4 5.9a1.6 2.2 0 1 0 3.2 0a1.6 2.2 0 1 0 -3.2 0Z', part: 'body' },
    { d: 'M18.1 11a1.4 1.9 0 1 0 2.8 0a1.4 1.9 0 1 0 -2.8 0Z', part: 'body' },
  ],
  cat: [
    { d: 'M4.5 3.8 8.7 6.6a10 10 0 0 1 6.6 0l4.2-2.8V13a7.5 7.5 0 0 1-15 0Z', part: 'body' },
    { d: 'M9 11.7v.01M15 11.7v.01', part: 'detail', width: 2.5 },
    { d: 'm10.2 15.5 1.8 1.2 1.8-1.2', part: 'detail' },
  ],
  dog: [
    { d: 'M7.5 4.5h9V15a4.5 5.5 0 0 1-9 0Z', part: 'body' },
    {
      d: 'M7.5 4.5C4.8 4.5 3 7.5 3 12c0 .8.5 1.3 1.3 1.3 1.7 0 3.2-1.3 3.2-3.3ZM16.5 4.5c2.7 0 4.5 3 4.5 7.5 0 .8-.5 1.3-1.3 1.3-1.7 0-3.2-1.3-3.2-3.3Z',
      part: 'body',
    },
    { d: 'M7.5 4.5V10M16.5 4.5V10', part: 'detail', width: 1.2 },
    { d: 'M10.5 9.7v.01M13.5 9.7v.01', part: 'detail', width: 2.1 },
    { d: 'M12 15.5v.01', part: 'detail', width: 3.2 },
  ],
  'tools-box': [
    { d: 'M8.5 8V4.5h7V8' },
    {
      d: 'M6 8h12a3 3 0 0 1 3 3v6a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-6a3 3 0 0 1 3 -3Z',
      part: 'body',
    },
    { d: 'M3 13h18', part: 'detail', cap: 'square' },
    { d: 'M3 13h18', part: 'gap', width: 2.3, cap: 'square' },
    { d: 'M8 11.8v2.7M16 11.8v2.7', part: 'detail' },
  ],
  bucket: [
    { d: 'M4 10h16l-1.7 8.5a2.5 2.5 0 0 1-2.5 2H8.2a2.5 2.5 0 0 1-2.5-2Z', part: 'body' },
    { d: 'M4 10a8 6.5 0 0 1 16 0' },
  ],
  hammer: [
    { d: 'M6.5 2.3h7.5c2.5 0 4.2 1.7 4.7 5H6.5Z', part: 'body', transform: 'rotate(45 12 12)' },
    { d: 'M10.2 7.3h3.2v15.4h-3.2Z', part: 'body', transform: 'rotate(45 12 12)' },
    { d: 'M6.5 7.3h12.2', part: 'detail', cap: 'square', transform: 'rotate(45 12 12)' },
    { d: 'M6.5 7.3h12.2', part: 'gap', width: 2.3, cap: 'square', transform: 'rotate(45 12 12)' },
  ],
} as const satisfies Record<string, Drawing>;

export { homeAndThings };
