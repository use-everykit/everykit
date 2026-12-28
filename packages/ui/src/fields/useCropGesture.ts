import { useRef } from 'react';
import { type GestureResponderEvent, type ViewProps } from 'react-native';

import { dragArea, useScrollHold } from '../base';
import { MAX_ZOOM, type Crop, type Size } from './crop';

interface CropGestureOptions {
  readonly crop: Crop;
  /** The size of the photo on the screen. */
  readonly shown: Size;
  /** Answers with the crop that it came to, which may stop at the edge of the photo. */
  readonly onMove: (crop: Crop) => Crop;
}

/** Where the fingers are: the middle of them and how far they are apart. */
interface Grip {
  readonly fingers: number;
  readonly x: number;
  readonly y: number;
  readonly spread: number;
}

interface HeldCrop extends Grip {
  readonly crop: Crop;
}

const gripOf = ({ nativeEvent }: GestureResponderEvent): Grip => {
  const [first, second] = nativeEvent.touches;
  if (first === undefined || second === undefined) {
    return { fingers: 1, x: nativeEvent.pageX, y: nativeEvent.pageY, spread: 1 };
  }
  return {
    fingers: 2,
    x: (first.pageX + second.pageX) / 2,
    y: (first.pageY + second.pageY) / 2,
    spread: Math.hypot(first.pageX - second.pageX, first.pageY - second.pageY),
  };
};

/** Moves the photo with one finger, and zooms it with two. */
const useCropGesture = ({ crop, shown, onMove }: CropGestureOptions): ViewProps => {
  const { hold, release } = useScrollHold();
  const held = useRef<HeldCrop | null>(null);

  const move = (event: GestureResponderEvent): void => {
    const grip = gripOf(event);
    if (held.current?.fingers !== grip.fingers) {
      held.current = { ...grip, crop };
      return;
    }
    const { x, y, spread, crop: from } = held.current;
    const zoom = Math.min(MAX_ZOOM, Math.max(1, (from.zoom * grip.spread) / spread));
    const scale = zoom / crop.zoom;
    const moved = onMove({
      x: from.x - (grip.x - x) / (shown.width * scale),
      y: from.y - (grip.y - y) / (shown.height * scale),
      zoom,
    });
    held.current = { ...grip, crop: moved };
  };

  const letGo = (): void => {
    release();
    held.current = null;
  };

  return {
    ...dragArea,
    onStartShouldSetResponder: () => true,
    onMoveShouldSetResponder: () => true,
    onResponderTerminationRequest: () => false,
    onResponderGrant: (event): boolean => {
      hold();
      held.current = { ...gripOf(event), crop };
      // Keeps Android from scrolling the page.
      return true;
    },
    onResponderMove: move,
    onResponderRelease: letGo,
    onResponderTerminate: letGo,
  };
};

export { useCropGesture };
