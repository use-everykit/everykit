import { type Drawing } from './types';

const placesAndTravel = {
  pin: [
    { d: 'M12 21c-5-4.8-7.5-8-7.5-10.7a7.5 7.5 0 0 1 15 0C19.5 13 17 16.2 12 21Z', part: 'body' },
    { d: 'M9.5 10.3a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0Z', part: 'detail' },
  ],
  map: [
    { d: 'm3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2Z', part: 'body' },
    { d: 'M9 4v14M15 6v14', part: 'detail', cap: 'square' },
    { d: 'M9 4v14M15 6v14', part: 'gap', width: 2.3, cap: 'square' },
  ],
  compass: [
    { d: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z', part: 'body' },
    { d: 'm16 8-2.3 5.7L8 16l2.3-5.7Z', part: 'detail' },
  ],
  home: [
    { d: 'm4 10.5 8-7 8 7V17.5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Z', part: 'body' },
    { d: 'M9.5 20.5v-6h5v6', part: 'detail' },
  ],
  building: [
    { d: 'M5 20.5V6.5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v14Z', part: 'body' },
    { d: 'M3 20.5h18' },
    { d: 'M9.5 8v.01M14.5 8v.01M9.5 12v.01M14.5 12v.01', part: 'detail', width: 2.4 },
    { d: 'M12 16.5v4', part: 'detail' },
  ],
  hospital: [
    { d: 'M4 20.5V6.5a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v14Z', part: 'body' },
    { d: 'M2.8 20.5h18.4' },
    { d: 'M12 7v6M9 10h6M9.7 20.5v-3.7h4.6v3.7', part: 'detail' },
  ],
  school: [
    { d: 'M7.5 13H3.5v7.5h17V13h-4' },
    { d: 'M7.5 20.5v-9.7L12 7.5l4.5 3.3v9.7Z', part: 'body' },
    { d: 'M12 7.5V3h4' },
    { d: 'M12 13v.01', part: 'detail', width: 2.5 },
    { d: 'M12 17v3.5', part: 'detail' },
  ],
  'church-tower': [
    { d: 'M12 2.8v5.7M10.2 4.5h3.6M8 14.5H3.5v6h17v-6H16' },
    { d: 'm8 13 4-4.5 4 4.5v7.5H8Z', part: 'body' },
    { d: 'M12 16.5v4', part: 'detail' },
  ],
  park: [
    { d: 'M2.8 8.5a5.2 5.2 0 1 0 10.4 0a5.2 5.2 0 1 0 -10.4 0Z', part: 'body' },
    { d: 'M8 13.7v6.8M3 20.5h18M13.5 15.5h7M14.8 15.5v5M19.2 15.5v5M15 12h4' },
  ],
  plane: [
    {
      d: 'M12 2.5c1.1 0 1.7 1.1 1.7 2.5v4.2l7.6 4.6v2.2l-7.6-2.3v4.2l2.3 1.7V21.3L12 20.2l-4 1.1v-1.7l2.3-1.7v-4.2L2.7 16v-2.2l7.6-4.6V5c0-1.4.6-2.5 1.7-2.5Z',
      part: 'body',
      transform: 'rotate(45 12 12)',
    },
  ],
  'plane-landing': [
    {
      d: 'm3.3 5.5 2.2.6 1.8 3.4 4 1L10 4l2.5.7 4.3 7.2 2.8.7a1.75 1.75 0 0 1-.9 3.4L5.3 12.4Z',
      part: 'body',
    },
    { d: 'M3 20.3h18' },
  ],
  train: [
    { d: 'M5 7a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v7.5a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3Z', part: 'body' },
    { d: 'M5 10.5h14M12 3v7.5', part: 'detail', cap: 'square' },
    { d: 'M5 10.5h14M12 3v7.5', part: 'gap', width: 2.3, cap: 'square' },
    { d: 'M9 14v.01M15 14v.01', part: 'detail', width: 2.4 },
    { d: 'M8 17.5 6 21M16 17.5l2 3.5' },
  ],
  tram: [
    { d: 'M8 3h8M12 3v3.5' },
    { d: 'M5.5 9.5a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v8.5h-13Z', part: 'body' },
    { d: 'M5.5 13h13', part: 'detail', cap: 'square' },
    { d: 'M5.5 13h13', part: 'gap', width: 2.3, cap: 'square' },
    { d: 'M12 9.7v.01', part: 'detail', width: 2.2 },
    { d: 'M3.5 21h17' },
  ],
  bus: [
    {
      d: 'M3.6 17.5h-.8v-10A2.5 2.5 0 0 1 5.3 5h13.4a2.5 2.5 0 0 1 2.5 2.5v10h-.8a3.2 3.2 0 0 0-6.4 0h-4a3.2 3.2 0 0 0-6.4 0Z',
      part: 'body',
    },
    { d: 'M2.8 11h18.4M9 5v6M15 5v6', part: 'detail', cap: 'square' },
    { d: 'M2.8 11h18.4M9 5v6M15 5v6', part: 'gap', width: 2.3, cap: 'square' },
    { d: 'M6.8 17.7v.01M17.2 17.7v.01', width: 2.9 },
  ],
  car: [
    {
      d: 'M3.7 17h-.9v-3.2a2.5 2.5 0 0 1 2-2.5l1.9-4.2A2.5 2.5 0 0 1 9 5.5h4.7a2.5 2.5 0 0 1 2 1l3.3 4.6a2.7 2.7 0 0 1 2.2 2.6V17h-.9a3.2 3.2 0 0 0-6.4 0h-3.8a3.2 3.2 0 0 0-6.4 0Z',
      part: 'body',
    },
    { d: 'M4.8 11.3h14.2M11.7 5.5v5.8', part: 'detail', cap: 'square' },
    { d: 'M4.8 11.3h14.2M11.7 5.5v5.8', part: 'gap', width: 2.3, cap: 'square' },
    { d: 'M6.9 17.2v.01M17.1 17.2v.01', width: 2.9 },
  ],
  taxi: [
    { d: 'M9.5 6.8V3.5h4v3.3' },
    {
      d: 'M3.7 18h-.9v-3.2a2.5 2.5 0 0 1 2-2.5l1.9-4A2.5 2.5 0 0 1 9 6.8h4.7a2.5 2.5 0 0 1 2 1l3.3 4.3a2.7 2.7 0 0 1 2.2 2.6V18h-.9a3.2 3.2 0 0 0-6.4 0h-3.8a3.2 3.2 0 0 0-6.4 0Z',
      part: 'body',
    },
    { d: 'M4.8 12.3h14.2M11.7 6.8v5.5', part: 'detail', cap: 'square' },
    { d: 'M4.8 12.3h14.2M11.7 6.8v5.5', part: 'gap', width: 2.3, cap: 'square' },
    { d: 'M6.9 18.2v.01M17.1 18.2v.01', width: 2.9 },
  ],
  bike: [
    { d: 'M2.3 16a3.7 3.7 0 1 0 7.4 0a3.7 3.7 0 1 0 -7.4 0Z' },
    { d: 'M14.3 16a3.7 3.7 0 1 0 7.4 0a3.7 3.7 0 1 0 -7.4 0Z' },
    { d: 'M18 16 14.3 6H17M12 16 9 7M7.3 7h3.4M6 16l3.7-6.5h5.6L12 16Z' },
  ],
  scooter: [
    { d: 'M3.2 18.2a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0Z', part: 'body' },
    { d: 'M16.2 18.2a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0Z', part: 'body' },
    { d: 'M7.8 18.2h5c.3-2.6 1.9-4.4 4.5-5M18.1 15.9 15.5 4H11.5' },
  ],
  ferry: [
    { d: 'M10 7V3.5h4V7' },
    { d: 'M6.7 12.5V7h10.6v5.5', part: 'body' },
    { d: 'm3.8 13.5 8.2-3 8.2 3-2.2 4H6Z', part: 'body' },
    { d: 'm3.8 13.5 8.2-3 8.2 3M12 10.5v7', part: 'detail' },
    { d: 'M3 21c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1' },
  ],
  walk: [
    { d: 'M11.1 4.7a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0Z', part: 'body' },
    { d: 'm12.8 9-1.6 5.5 3.3 2.5 1.5 4M11.2 14.5 10.5 17.5 7.5 21M7.5 13l1.3-3.2 4-.8 2 3 3 1' },
  ],
  fuel: [
    { d: 'M4.5 20.5V6.5a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v14Z', part: 'body' },
    { d: 'M2.8 20.5h13.4M14.5 12.5h.8a1.5 1.5 0 0 1 1.5 1.5v2.8a2.1 2.1 0 0 0 4.2 0V9l-3.3-3.3' },
    { d: 'M8 8.3h3', part: 'detail' },
  ],
  charger: [
    { d: 'M4 20.5V6.5a3 3 0 0 1 3-3h3.5a3 3 0 0 1 3 3v14Z', part: 'body' },
    { d: 'M2.8 20.5h12' },
    { d: 'm9.5 7.5-2.3 4.3h3.1L8 16', part: 'detail' },
    {
      d: 'M13.5 13.5h.5a1.5 1.5 0 0 1 1.5 1.5v1.8a1.75 1.75 0 0 0 3.5 0V12.3M17.7 8V5.5M20.3 8V5.5',
    },
    { d: 'M16.5 8h5v1.8a2.5 2.5 0 0 1-5 0Z', part: 'body' },
  ],
  parking: [
    {
      d: 'M6.5 3.5h11a3 3 0 0 1 3 3v11a3 3 0 0 1 -3 3h-11a3 3 0 0 1 -3 -3v-11a3 3 0 0 1 3 -3Z',
      part: 'body',
    },
    { d: 'M9.5 17V7h3.7a3.2 3.2 0 0 1 0 6.4H9.5', part: 'detail' },
  ],
  suitcase: [
    { d: 'M9 7.5v-4h6v4M6.4 19.3v1.7M17.6 19.3v1.7' },
    {
      d: 'M7 7.5h10a3 3 0 0 1 3 3v6a3 3 0 0 1 -3 3h-10a3 3 0 0 1 -3 -3v-6a3 3 0 0 1 3 -3Z',
      part: 'body',
    },
    { d: 'M8.7 7.5v12M15.3 7.5v12', part: 'detail', cap: 'square' },
    { d: 'M8.7 7.5v12M15.3 7.5v12', part: 'gap', width: 2.3, cap: 'square' },
  ],
  passport: [
    {
      d: 'M8 3h8a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-8a3 3 0 0 1 -3 -3v-12a3 3 0 0 1 3 -3Z',
      part: 'body',
    },
    { d: 'M8.7 10a3.3 3.3 0 1 0 6.6 0a3.3 3.3 0 1 0 -6.6 0Z', part: 'detail' },
    { d: 'M9 17h6M8.7 10h6.6', part: 'detail' },
  ],
  bed: [
    { d: 'M3 5.5v14M3 16h18v3.5' },
    { d: 'M11 16v-5.5h7a3 3 0 0 1 3 3V16Z', part: 'body' },
    { d: 'M5.1 12a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0Z', part: 'body' },
  ],
  'key-card': [
    {
      d: 'M6 5h12a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3Z',
      part: 'body',
    },
    { d: 'M7.5 12v.01', part: 'detail', width: 3.2 },
    { d: 'M11.5 9.5a4 4 0 0 1 0 5M15 7.8a7.5 7.5 0 0 1 0 8.4', part: 'detail' },
  ],
  tent: [
    { d: 'M12 5 3 19.5h18Z', part: 'body' },
    { d: 'M10.5 2.7 12 5l1.5-2.3' },
    { d: 'm8.7 19.5 3.3-7 3.3 7', part: 'detail' },
  ],
  mountain: [
    { d: 'M2.5 19.5 9.5 5.5l4 7.5 1.8-2.5 6.2 9Z', part: 'body' },
    { d: 'm7 10.7 2.5 1.7 2.5-1.7', part: 'detail' },
  ],
  beach: [
    { d: 'M3.7 12.5a8.3 8.3 0 0 1 16.6 0Z', part: 'body', transform: 'rotate(-18 12 12.5)' },
    {
      d: 'M9 12.5c-.3-3.5.8-6.3 3-8.3M15 12.5c.3-3.5-.8-6.3-3-8.3',
      part: 'detail',
      transform: 'rotate(-18 12 12.5)',
    },
    { d: 'm12.3 13.4 2.3 7.1M3 20.5h18' },
  ],
  'traffic-light': [
    {
      d: 'M10 2.8h4a3 3 0 0 1 3 3v12.4a3 3 0 0 1 -3 3h-4a3 3 0 0 1 -3 -3v-12.4a3 3 0 0 1 3 -3Z',
      part: 'body',
    },
    { d: 'M12 7v.01M12 12v.01M12 17v.01', part: 'detail', width: 3 },
  ],
  route: [
    { d: 'M3.3 18a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0Z', part: 'body' },
    { d: 'M15.3 6a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0Z', part: 'body' },
    { d: 'M8.7 18h7.8a3 3 0 0 0 0-6h-9a3 3 0 0 1 0-6h7.8' },
  ],
} as const satisfies Record<string, Drawing>;

export { placesAndTravel };
