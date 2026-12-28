import { type EdgeInsets } from 'react-native-safe-area-context';

/** Where something is in the window. `start` counts from the side where reading starts. */
interface Anchor {
  readonly start: number;
  readonly top: number;
  readonly width: number;
  readonly height: number;
}

interface PopupSpace {
  readonly width: number;
  readonly height: number;
  readonly insets: EdgeInsets;
}

interface PopupPlacement {
  readonly side: 'above' | 'below';
  /** In the middle of the window when a menu would fit beside neither edge of the anchor. */
  readonly align: 'start' | 'end' | 'center';
  readonly maxWidth: number;
  readonly maxHeight: number;
  /** Distance from the edge of the window that the popup hangs on. */
  readonly offset: number;
  readonly inset: number;
}

const GAP: number = 2;
const MARGIN: number = 12;
const USUAL_WIDTH: number = 240;
/** Beyond it the text of a menu is far from its icon. */
const WIDEST: number = 360;
/** Five rows. A longer menu scrolls. */
const ENOUGH: number = 260;

/** Below what it belongs to, unless `needed` fits only above. */
const placePopup = (anchor: Anchor, space: PopupSpace, needed: number): PopupPlacement => {
  const bottom = anchor.top + anchor.height;
  const above = anchor.top - space.insets.top - MARGIN - GAP;
  const below = space.height - bottom - space.insets.bottom - MARGIN - GAP;
  const side = below < needed && above > below ? 'above' : 'below';

  const roomFromStart = space.width - anchor.start - MARGIN;
  const roomFromEnd = anchor.start + anchor.width - MARGIN;
  const maxWidth = Math.max(roomFromStart, roomFromEnd);
  const room = side === 'above' ? above : below;
  const free = above + below + anchor.height + GAP * 2;
  // On a phone in landscape a menu may fit on neither side. Then it covers its anchor.
  const maxHeight = Math.max(room, Math.min(needed, ENOUGH, free));
  const edge = side === 'above' ? space.height - anchor.top : bottom;
  const shared = { side, maxHeight, offset: edge + GAP - (maxHeight - room) } as const;

  if (maxWidth < USUAL_WIDTH) {
    return { ...shared, align: 'center', maxWidth: space.width - MARGIN * 2, inset: MARGIN };
  }
  const align = roomFromStart >= roomFromEnd ? 'start' : 'end';

  return {
    ...shared,
    align,
    maxWidth: Math.min(maxWidth, WIDEST),
    inset: align === 'start' ? anchor.start : space.width - anchor.start - anchor.width,
  };
};

export { placePopup, type Anchor, type PopupPlacement, type PopupSpace };
