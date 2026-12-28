import { useRef } from 'react';
import { I18nManager, type GestureResponderEvent, type ViewProps } from 'react-native';

import { useIsRtl } from '../theme';
import { dragArea } from './dragArea';

interface Point {
  readonly x: number;
  readonly y: number;
}

type SwipeDirection = 'start' | 'end';

/** The directions that do something at the moment. */
type UsedDirections = Readonly<Record<SwipeDirection, boolean>>;

/** Far enough that a shaky tap does not count. */
const SWIPE_DISTANCE: number = 24;

/** Undefined while it could still be a tap, or when the finger scrolls the page. */
const swipeDirection = (
  from: Point,
  to: Point,
  isMirrored: boolean,
): SwipeDirection | undefined => {
  const across = to.x - from.x;
  if (Math.abs(across) < SWIPE_DISTANCE) return undefined;
  if (Math.abs(across) < 2 * Math.abs(to.y - from.y)) return undefined;
  return across > 0 === isMirrored ? 'start' : 'end';
};

const pointOf = ({ nativeEvent }: GestureResponderEvent): Point => ({
  x: nativeEvent.pageX,
  y: nativeEvent.pageY,
});

/** Props for a view whose children can still be pressed. */
const useSwipe = (
  onSwipe: (direction: SwipeDirection) => void,
  used: UsedDirections,
): ViewProps => {
  const isMirrored = useIsRtl();
  // The language of the app can read the other way than the one iOS runs in.
  const goesBack: SwipeDirection = isMirrored === I18nManager.isRTL ? 'end' : 'start';
  const start = useRef<Point>({ x: 0, y: 0 });
  const directionOf = (event: GestureResponderEvent): SwipeDirection | undefined =>
    swipeDirection(start.current, pointOf(event), isMirrored);

  return {
    ...(used[goesBack] && dragArea),
    onStartShouldSetResponderCapture: (event): boolean => {
      start.current = pointOf(event);
      return false;
    },
    onMoveShouldSetResponder: (event) => directionOf(event) !== undefined,
    onResponderGrant: (event): void => {
      const direction = directionOf(event);
      if (direction !== undefined) onSwipe(direction);
    },
  };
};

export { swipeDirection, useSwipe, type SwipeDirection };
