import { useRef, type RefObject } from 'react';
import { type HostInstance, type ViewProps, type ViewStyle } from 'react-native';

import { arrowStep, SLIDER_ACTIONS, useArrows, useTrack } from '../base';
import { useIsRtl } from '../theme';

interface SliderOptions {
  readonly label: string;
  /** The value as it is read aloud. */
  readonly text: string;
  readonly value: number;
  readonly max: number;
  /** How far one press of an arrow key goes. */
  readonly step: number;
  /** For things that are not mirrored in right-to-left languages. */
  readonly isLeftToRight?: boolean;
  /** `isDone` is false for as long as the finger is down. */
  readonly onSlide: (value: number, isDone: boolean) => void;
}

interface SliderHandle {
  readonly ref: RefObject<HostInstance | null>;
  readonly sliderProps: ViewProps;
  /** Belongs at the end of the style. */
  readonly ring: ViewStyle | undefined;
}

/** Turns any view into a slider, for fingers, keys and screen readers. */
const useSlider = ({
  label,
  text,
  value,
  max,
  step,
  isLeftToRight = false,
  onSlide,
}: SliderOptions): SliderHandle => {
  const isMirrored = useIsRtl() && !isLeftToRight;
  const last = useRef<number>(value);

  const { ref, trackProps } = useTrack({
    isLeftToRight,
    onMove: (share) => {
      last.current = share * max;
      onSlide(last.current, false);
    },
    onEnd: () => onSlide(last.current, true),
  });

  const moveBy = (steps: number): void =>
    onSlide(Math.min(max, Math.max(0, value + steps * step)), true);

  const { keyProps, ring } = useArrows((key) => {
    const steps = arrowStep(key, isMirrored);
    if (steps !== undefined) moveBy(steps);
    return steps !== undefined;
  });

  return {
    ref,
    ring,
    sliderProps: {
      ...trackProps,
      ...keyProps,
      accessible: true,
      role: 'slider',
      'aria-label': label,
      'aria-valuemin': 0,
      'aria-valuemax': Math.round(max),
      'aria-valuenow': Math.round(value),
      'aria-valuetext': text,
      tabIndex: 0,
      accessibilityActions: SLIDER_ACTIONS,
      onAccessibilityAction: ({ nativeEvent }) =>
        moveBy(nativeEvent.actionName === 'increment' ? 1 : -1),
    },
  };
};

export { useSlider, type SliderHandle, type SliderOptions };
