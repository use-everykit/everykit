import { type ViewStyle } from 'react-native';

interface ScrollDirection {
  readonly style?: ViewStyle;
  readonly contentContainerStyle?: ViewStyle;
}

const NONE: ScrollDirection = {};

/** Only the Mac needs help, see scrollDirection.macos.ts. */
const useScrollDirection = (): ScrollDirection => NONE;

export { useScrollDirection, type ScrollDirection };
