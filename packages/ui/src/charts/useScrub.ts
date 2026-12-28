import { type RefObject } from 'react';
import { type HostInstance, type ViewProps, type ViewStyle } from 'react-native';

import { arrowStep, SLIDER_ACTIONS, useArrows, useTrack } from '../base';
import { useIsRtl } from '../theme';

interface ScrubOptions {
  readonly label: string;
  /** What the chosen value says, read aloud. */
  readonly text: string;
  readonly count: number;
  readonly value: number;
  readonly onChange: (value: number) => void;
  /** Turns a place between 0 and 1 into the index of a value. */
  readonly indexAt: (share: number) => number;
}

interface Scrub {
  readonly ref: RefObject<HostInstance | null>;
  readonly width: number;
  /** Props for the view that covers the chart. */
  readonly scrubProps: ViewProps;
  /** Belongs at the end of the style of that view. */
  readonly ring: ViewStyle | undefined;
}

const indexAfterArrow = (
  key: string,
  index: number,
  count: number,
  isMirrored: boolean,
): number | undefined => {
  if (key === 'Home') return 0;
  if (key === 'End') return count - 1;
  const step = arrowStep(key, isMirrored);
  return step === undefined ? undefined : Math.min(count - 1, Math.max(0, index + step));
};

/** Chooses a value of a chart by dragging over it, with the arrow keys, a remote or with a screen reader. */
const useScrub = ({ label, text, count, value, onChange, indexAt }: ScrubOptions): Scrub => {
  const isMirrored = useIsRtl();
  const moveTo = (index: number): void => {
    const next = Math.min(count - 1, Math.max(0, index));
    if (next !== value) onChange(next);
  };
  const { ref, width, trackProps } = useTrack({
    onMove: (share) => moveTo(indexAt(share)),
    letsScroll: true,
  });
  const { keyProps, ring } = useArrows((key) => {
    const next = indexAfterArrow(key, value, count, isMirrored);
    if (next !== undefined) moveTo(next);
    return next !== undefined;
  });

  return {
    ref,
    width,
    ring,
    scrubProps: {
      ...trackProps,
      ...keyProps,
      accessible: true,
      role: 'slider',
      'aria-label': label,
      'aria-valuemin': 0,
      'aria-valuemax': count - 1,
      'aria-valuenow': value,
      'aria-valuetext': text,
      tabIndex: 0,
      accessibilityActions: SLIDER_ACTIONS,
      onAccessibilityAction: ({ nativeEvent }) =>
        moveTo(value + (nativeEvent.actionName === 'increment' ? 1 : -1)),
    },
  };
};

export { indexAfterArrow, useScrub, type Scrub };
