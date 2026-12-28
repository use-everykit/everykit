import { PART_GAP } from '../base';
import { HEIGHTS } from './buttonLook';

/**
 * How many of `count` buttons to show in a row of `width`. The rest go behind a "more" button,
 * which takes a place itself. It is there anyway when `hasOverflow` is set.
 */
const shownInToolbar = (count: number, width: number, hasOverflow: boolean): number => {
  const places = Math.floor((width + PART_GAP) / (HEIGHTS.medium + PART_GAP));
  if (count + (hasOverflow ? 1 : 0) <= places) return count;
  return Math.max(0, places - 1);
};

export { shownInToolbar };
