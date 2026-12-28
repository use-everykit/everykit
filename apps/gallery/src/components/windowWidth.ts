/** A watch, a phone or tablet, or a window with room for the list of pages beside the open one. */
type WindowSize = 'small' | 'usual' | 'wide';

const SMALL: number = 300;
const WIDE: number = 960;

const sizeOfWidth = (width: number): WindowSize => {
  if (width < SMALL) return 'small';
  return width < WIDE ? 'usual' : 'wide';
};

export { sizeOfWidth, type WindowSize };
