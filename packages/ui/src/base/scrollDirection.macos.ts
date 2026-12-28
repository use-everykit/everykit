import { StyleSheet } from 'react-native';

import { useIsRtl } from '../theme';
import { type ScrollDirection } from './scrollDirection';

/**
 * React Native on the Mac draws what scrolls from right to left as in a mirror. So the frame goes
 * from left to right, and only the content turns around.
 */
const useScrollDirection = (): ScrollDirection => (useIsRtl() ? turned : {});

const turned = StyleSheet.create({
  style: { direction: 'ltr' },
  contentContainerStyle: { direction: 'rtl' },
});

export { useScrollDirection };
