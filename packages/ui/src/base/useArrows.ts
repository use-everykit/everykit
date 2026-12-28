import { Platform, type KeyDownEvent, type ViewProps, type ViewStyle } from 'react-native';

import { type Direction } from './place';
import { focusMark } from './pointerCss';
import { useMacArrows } from './useMacArrows';
import { useRemoteArrows } from './useRemoteArrows';

/** Gets the name of the key, such as `ArrowLeft`, and says whether it did something with it. */
type OnArrow = (key: string) => boolean;

interface Arrows {
  readonly keyProps: ViewProps;
  /** Belongs at the end of the style. */
  readonly ring: ViewStyle | undefined;
}

type UseArrows = (onArrow: OnArrow, direction?: Direction, isDisabled?: boolean) => Arrows;

const useKeyboardArrows: UseArrows = (onArrow) => ({
  keyProps: {
    ...focusMark,
    onKeyDown: (event: KeyDownEvent): void => {
      if (onArrow(event.nativeEvent.key)) event.preventDefault();
    },
  },
  ring: undefined,
});

const arrowsFor = (): UseArrows => {
  if (Platform.OS === 'macos') return useMacArrows;
  return Platform.OS === 'android' || Platform.isTV ? useRemoteArrows : useKeyboardArrows;
};

/**
 * For a view with a value that the arrow keys change, such as a slider. With a remote only the
 * arrows along `direction` arrive, and the others leave the view. A disabled one keeps none.
 */
const useArrows: UseArrows = arrowsFor();

export { useArrows, type Arrows, type OnArrow };
