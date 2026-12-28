import { type Drawing } from './types';

const moneyAndShopping = {
  bag: [
    { d: 'M5 8h14l1 9.8a2.5 2.5 0 0 1-2.5 2.7h-11A2.5 2.5 0 0 1 4 17.8Z', part: 'body' },
    { d: 'M8.5 8V7a3.5 3.5 0 0 1 7 0v1' },
    { d: 'M8.5 9.9v1.4M15.5 9.9v1.4', part: 'detail' },
  ],
  cart: [
    { d: 'M2.5 4H5l.8 3.5' },
    { d: 'M5.8 7.5H21L19 15H7.5Z', part: 'body' },
    { d: 'M9 19.3v.01M17 19.3v.01', width: 3.2 },
  ],
  card: [
    {
      d: 'M6 5h12a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3Z',
      part: 'body',
    },
    { d: 'M3 10h18', part: 'detail', cap: 'square' },
    { d: 'M3 10h18', part: 'gap', width: 2.3, cap: 'square' },
    { d: 'M7 15h3', part: 'detail' },
  ],
  wallet: [
    { d: 'M6 7.5 17 3.5v4' },
    {
      d: 'M6 7.5h12a3 3 0 0 1 3 3v7a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-7a3 3 0 0 1 3 -3Z',
      part: 'body',
    },
    { d: 'M21 11.8h-4a2.2 2.2 0 0 0 0 4.4h4', part: 'detail' },
  ],
  coin: [
    { d: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z', part: 'body' },
    { d: 'M14.9 9.5a3.8 3.8 0 1 0 0 5M12 6.3v1.9M12 15.8v1.9', part: 'detail' },
  ],
  coins: [
    { d: 'M3 9a6 6 0 1 0 12 0a6 6 0 1 0 -12 0Z', part: 'body' },
    { d: 'M9 7v4', part: 'detail' },
    { d: 'M17 9.3a6 6 0 1 1-7.7 7.7' },
    { d: 'M17 9.3a6 6 0 1 1-7.7 7.7 8 8 0 0 0 7.7-7.7Z', part: 'fill' },
  ],
  cash: [
    {
      d: 'M6 6h12a3 3 0 0 1 3 3v6a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-6a3 3 0 0 1 3 -3Z',
      part: 'body',
    },
    { d: 'M9.5 12a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0Z', part: 'detail' },
    { d: 'M6.7 12v.01M17.3 12v.01', part: 'detail', width: 2.3 },
  ],
  bank: [
    { d: 'M12 3 3.5 8.5h17Z', part: 'body' },
    { d: 'M6 12v5M10 12v5M14 12v5M18 12v5M3.5 20.5h17' },
  ],
  receipt: [
    { d: 'M5.5 3h13v18l-2.17-1.8L14.17 21 12 19.2 9.83 21l-2.17-1.8L5.5 21Z', part: 'body' },
    { d: 'M9 8h6M9 12.5h6', part: 'detail' },
  ],
  percent: [
    { d: 'M4.3 7.3a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z', part: 'body' },
    { d: 'M13.7 16.7a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z', part: 'body' },
    { d: 'm18.5 5.5-13 13' },
  ],
  gift: [
    { d: 'M5.5 8h13a2 2 0 0 1 2 2v2.5h-17V10a2 2 0 0 1 2-2Z', part: 'body' },
    { d: 'M5 12.5V18a2.5 2.5 0 0 0 2.5 2.5h9A2.5 2.5 0 0 0 19 18v-5.5', part: 'body' },
    { d: 'M3.5 12.5h17M12 8v12.5', part: 'detail', cap: 'square' },
    { d: 'M3.5 12.5h17M12 8v12.5', part: 'gap', width: 2.3, cap: 'square' },
    { d: 'M12 8C8 8 6.5 7 6.5 5.4c0-2.8 4.5-2.7 5.5 2.6 1-5.3 5.5-5.4 5.5-2.6C17.5 7 16 8 12 8Z' },
  ],
  ticket: [
    {
      d: 'M3 8a2.5 2.5 0 0 1 2.5-2.5h13A2.5 2.5 0 0 1 21 8v1.7a2.3 2.3 0 0 0 0 4.6V16a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16v-1.7a2.3 2.3 0 0 0 0-4.6Z',
      part: 'body',
    },
    { d: 'M14.5 8.9v.01M14.5 12v.01M14.5 15.1v.01', part: 'detail', width: 2.1 },
  ],
  store: [
    { d: 'M5.2 3.8h13.6L21 9.5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0Z', part: 'body' },
    { d: 'M5 12.4v8h14v-8M10 20.4v-4.5h4v4.5' },
  ],
  box: [
    { d: 'm12 3 8 4.3v9.4L12 21l-8-4.3V7.3Z', part: 'body' },
    { d: 'm4 7.3 8 4.4 8-4.4M12 11.7V21M8 5.1l8 4.4', part: 'detail' },
  ],
  truck: [
    { d: 'M3.7 17.5h-.9V8a2 2 0 0 1 2-2H14v11.5h-3.9a3.2 3.2 0 0 0-6.4 0Z', part: 'body' },
    { d: 'M14 10h3.5l3.7 3.7v3.8h-.8a3.1 3.1 0 0 0-6.2 0H14Z', part: 'body' },
    { d: 'M14 6v11.5', part: 'detail', cap: 'square' },
    { d: 'M14 6v11.5', part: 'gap', width: 2.3, cap: 'square' },
    { d: 'M6.9 17.7v.01M17.3 17.7v.01', width: 2.9 },
  ],
  scale: [
    {
      d: 'M12 3.5v17M8 20.5h8M4.5 6.5h15M6.2 6.5l-3.2 7.5M6.2 6.5l3.2 7.5M17.8 6.5l-3.2 7.5M17.8 6.5l3.2 7.5',
    },
    { d: 'M3 14h6.4a3.2 3.2 0 0 1-6.4 0Z', part: 'body' },
    { d: 'M14.6 14H21a3.2 3.2 0 0 1-6.4 0Z', part: 'body' },
  ],
  'chart-bar': [
    { d: 'M3.5 20.2v-6.5a2 2 0 0 1 2-2h1.7v8.5Z', part: 'body' },
    { d: 'M10.2 20.2V5.8a2 2 0 0 1 2-2h1.7v16.4Z', part: 'body' },
    { d: 'M16.9 20.2V10.3a2 2 0 0 1 2-2h1.7v11.9Z', part: 'body' },
  ],
  'chart-line': [{ d: 'M4 4v16h16.5M7.8 14.7l3.7-4.2 3 2.5 5.5-6.5' }],
  'chart-pie': [
    { d: 'M10.5 5.8a7.7 7.7 0 1 0 7.7 7.7h-7.7Z', part: 'body' },
    { d: 'M14 3v7h7a7 7 0 0 0-7-7Z', part: 'body' },
  ],
  'trend-up': [{ d: 'm3 17.5 6.5-6.5 4 4L21 7.5M14.8 7.5H21v6.2' }],
  'trend-down': [{ d: 'm3 6.5 6.5 6.5 4-4 7.5 7.5M14.8 16.5H21v-6.2' }],
  calculator: [
    {
      d: 'M8 3h8a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-8a3 3 0 0 1 -3 -3v-12a3 3 0 0 1 3 -3Z',
      part: 'body',
    },
    { d: 'M9 7.5h6', part: 'detail' },
    {
      d: 'M9 12v.01M12 12v.01M15 12v.01M9 16.5v.01M12 16.5v.01M15 16.5v.01',
      part: 'detail',
      width: 2.2,
    },
  ],
  safe: [
    {
      d: 'M6.5 3.5h11a3 3 0 0 1 3 3v9a3 3 0 0 1 -3 3h-11a3 3 0 0 1 -3 -3v-9a3 3 0 0 1 3 -3Z',
      part: 'body',
    },
    { d: 'M9.3 11a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0Z', part: 'detail' },
    {
      d: 'm13.9 9.1 1.8-1.8M10.1 12.9l-1.8 1.8M13.9 12.9l1.8 1.8M10.1 9.1 8.3 7.3',
      part: 'detail',
    },
    { d: 'M7 18.5v2.3M17 18.5v2.3' },
  ],
} as const satisfies Record<string, Drawing>;

export { moneyAndShopping };
