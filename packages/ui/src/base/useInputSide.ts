import { Platform, type TextStyle } from 'react-native';

import { useIsRtl } from '../theme';
import { leftToRight } from './direction';

/**
 * Left and right trade places inside a mirrored layout on Android but not in an iPhone input, and
 * `start` follows the letters somebody types. An input that is not mirrored itself keeps to its side.
 */
const FIXED: TextStyle | undefined = Platform.OS === 'web' ? undefined : { direction: 'ltr' };

/** Starts the text of an input where the language does, even when people type in another one. */
const useInputSide = (isLeftToRight: boolean = false): TextStyle => {
  const textAlign = useIsRtl() ? 'right' : 'left';
  return { ...(isLeftToRight ? leftToRight : FIXED), textAlign };
};

export { useInputSide };
