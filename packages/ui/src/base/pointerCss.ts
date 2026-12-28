import { Platform } from 'react-native';

import { type Colors } from '../theme';

/** Marks a view for the style sheet. React Native for the web turns it into `data-everykit`. */
interface PointerMark {
  readonly dataSet?: { readonly everykit: 'press' | 'focus' | 'row' };
}

const markAs = (everykit: 'press' | 'focus' | 'row'): PointerMark =>
  Platform.OS === 'web' ? { dataSet: { everykit } } : {};

/** For views that can be pressed. */
const pressMark: PointerMark = markAs('press');

/** For views that only take keys, such as the thumb of a slider. */
const focusMark: PointerMark = markAs('focus');

/** For views that scroll sideways. */
const rowMark: PointerMark = markAs('row');

const PRESS = '[data-everykit="press"]';
const FOCUS = '[data-everykit="focus"]';
const ROW = '[data-everykit="row"]';
const RING = 2.5;
/** Shows on light and on dark, so it needs no color for each background. */
const HOVER: string = 'rgba(128, 128, 128, 0.1)';

/**
 * The ring lies inside the edge, where a neighbor in a group or the edge of a list cannot cover it.
 * Its second line in the color of the page keeps it visible on a button that is as dark as the ring.
 */
const pointerCss = ({
  canvas,
  line,
  primary,
}: Pick<Colors, 'canvas' | 'line' | 'primary'>): string => `
${PRESS} { user-select: none; }
${PRESS}[aria-disabled="true"] { cursor: default; }
${PRESS}:focus, ${FOCUS}:focus { outline: none; }
:where(${PRESS}:hover, ${PRESS}:focus-visible) { border-radius: 10px; }
${PRESS}:focus-visible::after {
  content: ""; position: absolute; inset: 0; z-index: 1; border-radius: inherit; pointer-events: none;
  outline: ${RING}px solid ${primary}; outline-offset: -${RING}px;
  box-shadow: inset 0 0 0 ${RING * 2}px ${canvas};
}
${FOCUS}:focus-visible { outline: ${RING}px solid ${primary}; outline-offset: 2px; }
${ROW}:focus-visible { outline: ${RING}px solid ${primary}; outline-offset: -${RING}px; }
@media (hover: hover) {
  ${ROW} { scrollbar-width: thin !important; scrollbar-color: ${line} transparent; }
  ${PRESS}:hover:not([aria-disabled="true"], :has(${PRESS}:hover))::after {
    content: ""; position: absolute; inset: 0; z-index: 1; border-radius: inherit; pointer-events: none;
    background: ${HOVER};
  }
}`;

export { focusMark, pointerCss, pressMark, rowMark };
