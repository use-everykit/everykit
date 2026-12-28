import { useState } from 'react';

import { useLabels, useLocale } from '../theme';
import { formatSeconds, type Playback } from './playback';
import { useSlider, type SliderHandle } from './useSlider';

interface Seek extends SliderHandle {
  /** Follows the finger, and the playback when there is none. */
  readonly position: number;
}

const STEP: number = 5;

/**
 * Players run from left to right in every language, as their buttons do. Waits until the finger is
 * up, as jumping through a file on the way there is slow.
 */
const useSeek = ({
  position,
  duration,
  onSeek,
}: Pick<Playback, 'position' | 'duration' | 'onSeek'>): Seek => {
  const labels = useLabels();
  const locale = useLocale();
  const [held, setHeld] = useState<number | undefined>(undefined);
  const shown = Math.min(duration, Math.max(0, held ?? position));

  const handle = useSlider({
    label: labels.position,
    text: labels.positionOf(formatSeconds(shown, locale), formatSeconds(duration, locale)),
    value: shown,
    max: duration,
    step: STEP,
    isLeftToRight: true,
    onSlide: (next, isDone) => {
      setHeld(isDone ? undefined : next);
      if (isDone) onSeek(next);
    },
  });

  return { ...handle, position: shown };
};

export { useSeek, type Seek };
