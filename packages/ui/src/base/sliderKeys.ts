import { type ViewProps } from 'react-native';

const SLIDER_ACTIONS: ViewProps['accessibilityActions'] = [
  { name: 'increment' },
  { name: 'decrement' },
];

/** The direction in which an arrow key moves a slider, or undefined for any other key. */
const arrowStep = (key: string, isMirrored: boolean): 1 | -1 | undefined => {
  if (key === 'ArrowUp' || key === (isMirrored ? 'ArrowLeft' : 'ArrowRight')) return 1;
  if (key === 'ArrowDown' || key === (isMirrored ? 'ArrowRight' : 'ArrowLeft')) return -1;
  return undefined;
};

export { arrowStep, SLIDER_ACTIONS };
