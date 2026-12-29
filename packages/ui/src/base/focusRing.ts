import { Platform, type ViewStyle } from 'react-native';

import { type Colors } from '../theme';
import { isAppleTv } from './isAppleTv';

/** For the style of a row that fills a scrolled list, where a ring around it would be cut off. */
const RING_INSIDE: number = -3;

/**
 * Puts it in front of its neighbors, which would cover the ring. With a `zIndex` React Native takes
 * the view out and adds it again, and an Apple TV then loses the focus at every press. One
 * point closer to the viewer looks the same and leaves the view where it is.
 */
const inFront = (points: number): ViewStyle =>
  isAppleTv
    ? { transform: [{ matrix: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, points, 1] }] }
    : { zIndex: points };

const IN_FRONT: ViewStyle = inFront(1);

/** For something that lies over views which can have the ring. */
const OVER_RING: ViewStyle = inFront(2);

/**
 * For a row or a button without a background, whose text the ring would touch. The text stays where
 * it is.
 */
const RING_ROOM: ViewStyle = { marginHorizontal: -8, paddingHorizontal: 8, borderRadius: 10 };

/** How far the ring reaches out of a button, and a point more. */
const RING_REACH: number = 6;

/** A `gap` between buttons, wide enough on a TV for the ring around one of them. */
const gapForRing = (gap: number): number => (Platform.isTV ? Math.max(gap, RING_REACH) : gap);

/** Between buttons that are not joined, so that the pointer on one does not run into the next. */
const BUTTON_GAP: number = gapForRing(4);

/** The ring without its color, which depends on the theme. */
const RING: ViewStyle = { ...IN_FRONT, outlineStyle: 'solid', outlineWidth: 3 };

/** Shows where the remote of a TV or a keyboard is. A browser has its own way, see pointerCss.ts. */
const focusRing = ({ ink }: Pick<Colors, 'ink'>): ViewStyle => ({ ...RING, outlineColor: ink });

export { BUTTON_GAP, focusRing, gapForRing, OVER_RING, RING, RING_INSIDE, RING_ROOM };
