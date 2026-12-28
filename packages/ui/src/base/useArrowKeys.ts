import { useRef, type RefCallback } from 'react';
import { Platform, type HostInstance, type KeyDownEvent } from 'react-native';

import { useIsRtl } from '../theme';
import { type Direction } from './place';
import { takeFocus } from './takeFocus';

interface ArrowKeysOptions {
  readonly count: number;
  readonly direction: Direction;
  /** Runs for the space bar, which Pressable leaves out for tabs and menu items on the web. */
  readonly onPress: (index: number) => void;
  /** Runs when an arrow key has moved the focus. */
  readonly onMove?: (index: number) => void;
  /** Runs for the arrows to the side in a column, where they open and close a further level. */
  readonly onSide?: (index: number, isForward: boolean) => void;
}

interface ArrowKeyProps {
  readonly ref: RefCallback<HostInstance>;
  /** Pressable keeps onKeyDown to itself on the web. */
  readonly onKeyDownCapture: (event: KeyDownEvent) => void;
}

const indexAfterKey = (
  key: string,
  index: number,
  count: number,
  direction: Direction,
  isMirrored: boolean,
): number | undefined => {
  const forward = direction === 'column' ? 'ArrowDown' : isMirrored ? 'ArrowLeft' : 'ArrowRight';
  const backward = direction === 'column' ? 'ArrowUp' : isMirrored ? 'ArrowRight' : 'ArrowLeft';
  if (key === forward) return (index + 1) % count;
  if (key === backward) return (index + count - 1) % count;
  if (key === 'Home') return 0;
  if (key === 'End') return count - 1;
  return undefined;
};

/** Moves the focus along a menu or a row of tabs, as people expect with a keyboard. */
const useArrowKeys = ({
  count,
  direction,
  onPress,
  onMove,
  onSide,
}: ArrowKeysOptions): ((index: number) => ArrowKeyProps) => {
  const isMirrored = useIsRtl();
  const nodes = useRef<Map<number, HostInstance>>(new Map<number, HostInstance>());

  return (index) => ({
    ref: (node): void => {
      if (node === null) nodes.current.delete(index);
      else nodes.current.set(index, node);
    },
    onKeyDownCapture: (event): void => {
      const { key } = event.nativeEvent;
      const next = indexAfterKey(key, index, count, direction, isMirrored);
      const isSide = key === 'ArrowLeft' || key === 'ArrowRight';
      if (key === ' ' && Platform.OS === 'web') onPress(index);
      else if (isSide && direction === 'column' && onSide !== undefined)
        onSide(index, (key === 'ArrowLeft') === isMirrored);
      else if (next === undefined) return;
      else {
        const node = nodes.current.get(next);
        if (node !== undefined) takeFocus(node);
        onMove?.(next);
      }
      event.preventDefault();
    },
  });
};

export { indexAfterKey, useArrowKeys, type ArrowKeyProps, type ArrowKeysOptions };
