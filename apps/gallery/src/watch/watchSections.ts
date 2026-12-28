import { dayPages } from './dayPages';
import { outPages } from './outPages';
import { partPages } from './partPages';
import { sportPages } from './sportPages';
import { timePages } from './timePages';
import { type WatchPage, type WatchSection } from './types';

const WATCH_SECTIONS: readonly WatchSection[] = [
  dayPages,
  outPages,
  timePages,
  sportPages,
  partPages,
];

const findWatchPage = (name: string): WatchPage | undefined =>
  WATCH_SECTIONS.flatMap(({ pages }) => pages).find((page) => page.name === name);

export { findWatchPage, WATCH_SECTIONS };
