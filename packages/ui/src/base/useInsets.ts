import { useContext } from 'react';
import { SafeAreaInsetsContext, type EdgeInsets } from 'react-native-safe-area-context';

import { useIsRtl } from '../theme';

interface Insets extends EdgeInsets {
  /** The left inset, or the right one in right-to-left. Above zero on a phone in landscape. */
  readonly start: number;
  readonly end: number;
}

const NONE: EdgeInsets = { top: 0, right: 0, bottom: 0, left: 0 };

/** Zero without a SafeAreaProvider, where the hook of the package itself would throw. */
const useInsets = (): Insets => {
  const insets = useContext(SafeAreaInsetsContext) ?? NONE;
  const isMirrored = useIsRtl();
  const { left, right } = insets;
  return { ...insets, start: isMirrored ? right : left, end: isMirrored ? left : right };
};

export { useInsets, type Insets };
