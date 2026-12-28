import { useCallback, useEffect, useRef, type FC, type Ref } from 'react';
import {
  Keyboard,
  Platform,
  ScrollView as NativeScrollView,
  TextInput,
  type FocusEvent,
  type ScrollViewInstance,
  type ScrollViewProps,
} from 'react-native';

import { ScrollHoldContext, useHeldScroll } from './ScrollHold';

interface IosScrollViewProps extends ScrollViewProps {
  readonly ref?: Ref<ScrollViewInstance>;
}

/** Between an input and the keyboard, for the border and the padding of the field around it. */
const ROOM_FOR_BORDER: number = 14;

/**
 * React Native scrolls until the input itself touches the keyboard, which hides the lower border
 * of the field.
 */
const ScrollView: FC<IosScrollViewProps> = ({
  ref,
  automaticallyAdjustKeyboardInsets = false,
  scrollEnabled = true,
  onFocus,
  ...props
}) => {
  const view = useRef<ScrollViewInstance>(null);
  const { isHeld, scrollHold } = useHeldScroll();
  const keyboardTop = useRef<number>(Infinity);

  useEffect(() => {
    if (!automaticallyAdjustKeyboardInsets || Platform.isTV) return undefined;
    const shown = Keyboard.addListener('keyboardWillShow', ({ endCoordinates }) => {
      keyboardTop.current = endCoordinates.screenY;
    });
    const hidden = Keyboard.addListener('keyboardWillHide', () => {
      keyboardTop.current = Infinity;
    });
    return (): void => {
      shown.remove();
      hidden.remove();
    };
  }, [automaticallyAdjustKeyboardInsets]);

  /** The keyboard is announced before the focus moves, so its place is known by now. */
  const showWholeField = useCallback<(event: FocusEvent) => void>(
    (event): void => {
      onFocus?.(event);
      const field = TextInput.State.currentlyFocusedInput();
      if (!view.current || !field) return;
      const covered = field.getBoundingClientRect().bottom + ROOM_FOR_BORDER - keyboardTop.current;
      if (covered > 0) view.current.scrollTo({ y: view.current.scrollTop + covered });
    },
    [onFocus],
  );

  return (
    <ScrollHoldContext value={scrollHold}>
      <NativeScrollView
        {...props}
        automaticallyAdjustKeyboardInsets={automaticallyAdjustKeyboardInsets}
        scrollEnabled={scrollEnabled && !isHeld}
        onFocus={showWholeField}
        ref={(node) => {
          view.current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) ref.current = node;
        }}
      />
    </ScrollHoldContext>
  );
};

export { ScrollView, type ScrollViewProps };
