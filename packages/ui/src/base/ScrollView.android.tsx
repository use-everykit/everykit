import { useCallback, useEffect, useRef, useState, type FC, type Ref } from 'react';
import {
  Keyboard,
  ScrollView as NativeScrollView,
  type ScrollViewInstance,
  type ScrollViewProps,
} from 'react-native';

import { ScrollHoldContext, useHeldScroll } from './ScrollHold';

interface AndroidScrollViewProps extends ScrollViewProps {
  readonly ref?: Ref<ScrollViewInstance>;
}

/** Android keeps this far away from the keyboard when it scrolls to a field. */
const ROOM_FOR_BORDER: number = 24;

/**
 * An app that draws from edge to edge is not made smaller for the keyboard, and React Native has
 * `automaticallyAdjustKeyboardInsets` for iOS only. Once the view ends above the keyboard, Android
 * itself scrolls to the field.
 */
const ScrollView: FC<AndroidScrollViewProps> = ({
  ref,
  automaticallyAdjustKeyboardInsets = false,
  scrollEnabled = true,
  onLayout,
  style,
  ...props
}) => {
  const view = useRef<ScrollViewInstance>(null);
  const { isHeld, scrollHold } = useHeldScroll();
  const [covered, setCovered] = useState<number>(0);

  const measure = useCallback<() => void>((): void => {
    const keyboard = Keyboard.metrics();
    if (!automaticallyAdjustKeyboardInsets || !keyboard) return;
    view.current?.measureInWindow((_x, y, _width, height) => {
      setCovered((before) => Math.max(0, y + height + before - keyboard.screenY));
    });
  }, [automaticallyAdjustKeyboardInsets]);

  useEffect(() => {
    if (!automaticallyAdjustKeyboardInsets) return undefined;
    const shown = Keyboard.addListener('keyboardDidShow', measure);
    const hidden = Keyboard.addListener('keyboardDidHide', () => setCovered(0));
    return (): void => {
      shown.remove();
      hidden.remove();
    };
  }, [automaticallyAdjustKeyboardInsets, measure]);

  return (
    <ScrollHoldContext value={scrollHold}>
      <NativeScrollView
        {...(covered > 0 && { fadingEdgeLength: { start: 0, end: ROOM_FOR_BORDER } })}
        {...props}
        scrollEnabled={scrollEnabled && !isHeld}
        ref={(node) => {
          view.current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) ref.current = node;
        }}
        onLayout={(event) => {
          // The window may have turned, or been made smaller after all.
          measure();
          onLayout?.(event);
        }}
        style={[style, covered > 0 && { marginBottom: covered }]}
      />
    </ScrollHoldContext>
  );
};

export { ScrollView, type ScrollViewProps };
