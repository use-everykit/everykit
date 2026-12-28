import { type ViewStyle } from 'react-native';

import { useTheme } from '../theme';
import { focusRing } from './focusRing';
import { isAppleTv } from './isAppleTv';

/**
 * The ring alone would make a new layer of the box. Its input is then taken out and added again,
 * which loses the focus, so the box is one all the time.
 */
const LAYER: ViewStyle = { isolation: 'isolate' };

/** For the box around an input. On an Apple TV it gets the ring that buttons have there. */
const useInputRing = (isFocused: boolean): ViewStyle | undefined => {
  const { colors } = useTheme();
  if (!isAppleTv) return undefined;
  return isFocused ? { ...LAYER, outlineOffset: 2, ...focusRing(colors) } : LAYER;
};

export { useInputRing };
