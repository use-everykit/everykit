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

type PointerColor = 'canvas' | 'hover' | 'line' | 'primary';

type PointerColors = Readonly<Record<`--everykit-${PointerColor}`, string>>;

/** The style sheet is there once for the page. Each provider sets these for what is inside it. */
const pointerColors = ({
  canvas,
  hover,
  line,
  primary,
}: Pick<Colors, PointerColor>): PointerColors => ({
  '--everykit-canvas': canvas,
  '--everykit-hover': hover,
  '--everykit-line': line,
  '--everykit-primary': primary,
});

/**
 * The ring lies inside the edge, where a neighbor in a group or the edge of a list cannot cover it.
 * Its second line in the color of the page keeps it visible on a button that is as dark as the ring.
 */
const POINTER_CSS: string = `
${PRESS} { user-select: none; }
${PRESS}[aria-disabled="true"] { cursor: default; }
${PRESS}:focus, ${FOCUS}:focus { outline: none; }
:where(${PRESS}:hover, ${PRESS}:focus-visible) { border-radius: 10px; }
${PRESS}:focus-visible::after {
  content: ""; position: absolute; inset: 0; z-index: 1; border-radius: inherit; pointer-events: none;
  outline: ${RING}px solid var(--everykit-primary); outline-offset: -${RING}px;
  box-shadow: inset 0 0 0 ${RING * 2}px var(--everykit-canvas);
}
${FOCUS}:focus-visible { outline: ${RING}px solid var(--everykit-primary); outline-offset: 2px; }
${ROW}:focus-visible { outline: ${RING}px solid var(--everykit-primary); outline-offset: -${RING}px; }
@media (hover: hover) {
  ${ROW} { scrollbar-width: thin !important; scrollbar-color: var(--everykit-line) transparent; }
  ${PRESS}:hover:not([aria-disabled="true"], :has(${PRESS}:hover))::after {
    content: ""; position: absolute; inset: 0; z-index: 1; border-radius: inherit; pointer-events: none;
    background: var(--everykit-hover);
  }
}`;

export { focusMark, POINTER_CSS, pointerColors, pressMark, rowMark, type PointerColors };
