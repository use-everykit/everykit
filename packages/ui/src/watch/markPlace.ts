interface MarkPlace {
  /** Both as a share of the track. */
  readonly start: number;
  readonly length: number;
}

/** The mark moves in steps, so that a screen is not drawn again for every point it scrolls. */
const STEPS: number = 40;
/** Shorter than this it is hard to see. */
const SHORTEST: number = 0.2;

/** How far down the content is, from 0 to 1. */
const scrolledShare = (offset: number, viewport: number, content: number): number => {
  const range = content - viewport;
  if (range <= 0) return 0;
  return Math.round(Math.min(1, Math.max(0, offset / range)) * STEPS) / STEPS;
};

/** Nothing when all of the content is in view. */
const markPlace = (scrolled: number, viewport: number, content: number): MarkPlace | undefined => {
  if (viewport === 0 || content <= viewport + 1) return undefined;
  const length = Math.max(SHORTEST, viewport / content);
  return { start: scrolled * (1 - length), length };
};

export { markPlace, scrolledShare, type MarkPlace };
