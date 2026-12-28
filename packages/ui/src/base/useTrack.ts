import { useRef, useState, type RefObject } from 'react';
import { type GestureResponderEvent, type HostInstance, type ViewProps } from 'react-native';

import { useIsRtl } from '../theme';
import { dragArea } from './dragArea';
import { useScrollHold } from './ScrollHold';

interface Track {
  readonly ref: RefObject<HostInstance | null>;
  /** Zero until the first layout. */
  readonly width: number;
  /** Props for the view that is dragged along. */
  readonly trackProps: ViewProps;
}

interface TrackOptions {
  /** `share` runs from 0 at the reading start to 1 at the end. */
  readonly onMove: (share: number) => void;
  readonly onStart?: (share: number) => void;
  readonly onEnd?: () => void;
  readonly disabled?: boolean;
  /** For things that are not mirrored in right-to-left languages. */
  readonly isLeftToRight?: boolean;
  /** Lets a finger that moves up or down scroll the page instead. */
  readonly letsScroll?: boolean;
}

/** Reports where a finger is on a horizontal track, such as a slider's. */
const useTrack = ({
  onMove,
  onStart,
  onEnd,
  disabled = false,
  isLeftToRight = false,
  letsScroll = false,
}: TrackOptions): Track => {
  const isMirrored = useIsRtl() && !isLeftToRight;
  const { hold, release } = useScrollHold();
  const ref = useRef<HostInstance>(null);
  const left = useRef<number>(0);
  const [width, setWidth] = useState<number>(0);

  const shareAt = (pageX: number): number => {
    if (width === 0) return 0;
    const share = Math.min(1, Math.max(0, (pageX - left.current) / width));
    return isMirrored ? 1 - share : share;
  };

  const finish = (): void => {
    release();
    onEnd?.();
  };

  return {
    ref,
    width,
    trackProps: {
      ...(!disabled && dragArea),
      onLayout: ({ nativeEvent }) => setWidth(nativeEvent.layout.width),
      onStartShouldSetResponder: () => !disabled,
      onMoveShouldSetResponder: () => !disabled,
      onResponderTerminationRequest: () => letsScroll,
      onResponderGrant: ({ nativeEvent: { pageX } }: GestureResponderEvent): boolean => {
        if (!letsScroll) hold();
        ref.current?.measureInWindow((x) => {
          left.current = x;
          const share = shareAt(pageX);
          onStart?.(share);
          onMove(share);
        });
        // Without this, Android scrolls the page as soon as the finger is a little off the line.
        return !letsScroll;
      },
      onResponderMove: ({ nativeEvent }) => onMove(shareAt(nativeEvent.pageX)),
      onResponderRelease: finish,
      onResponderTerminate: finish,
    },
  };
};

export { useTrack, type Track, type TrackOptions };
