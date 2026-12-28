import { type OverlayPlacement } from './Overlay';

interface SheetPlace {
  readonly placement: Extract<OverlayPlacement, 'bottom' | 'center'>;
  /** Room that stays free above a sheet, and on both ends of one in the middle. */
  readonly gap: number;
}

const WIDE: number = 640;
/** A phone in landscape is wide too, but has too little height for a sheet in the middle. */
const LOW: number = 480;
const GAP: number = 40;
const LOW_GAP: number = 12;

/** Sheets come from the bottom edge, except on a tablet or a desktop, where that is far away. */
const sheetPlacement = (width: number, height: number): SheetPlace => ({
  placement: width >= WIDE && height >= LOW ? 'center' : 'bottom',
  gap: height < LOW ? LOW_GAP : GAP,
});

export { sheetPlacement, type SheetPlace };
