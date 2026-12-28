import { useEffect, useState } from 'react';
import { Platform, type FocusEvent, type ViewProps, type ViewStyle } from 'react-native';

import { useTheme } from '../theme';
import { focusRing } from './focusRing';
import { type Direction } from './place';
import { listenToRemote } from './remoteKeys';
import { stillOnTv } from './stillOnTv';
import { useStableHandler } from './useStableHandler';

/** Events of react-native-tvos that React Native's types leave out. */
interface RemoteProps extends ViewProps {
  readonly isTVSelectable?: boolean;
  readonly trapFocusLeft?: boolean;
  readonly trapFocusRight?: boolean;
  readonly trapFocusUp?: boolean;
  readonly trapFocusDown?: boolean;
}

interface RemoteArrows {
  readonly keyProps: RemoteProps;
  readonly ring: ViewStyle | undefined;
}

const DOWN: number = 0;
const UP: number = 1;
/** In milliseconds, while a button of an Apple TV is held. Android repeats the key by itself. */
const REPEAT: number = 120;

/** The arrows across stay free, or there would be no way past a slider. */
const ARROWS: Readonly<Record<Direction, ReadonlyMap<string, string>>> = {
  row: new Map<string, string>([
    ['left', 'ArrowLeft'],
    ['right', 'ArrowRight'],
  ]),
  column: new Map<string, string>([
    ['up', 'ArrowUp'],
    ['down', 'ArrowDown'],
  ]),
};

/** Keeps the focus on the view, where the system would look for something on that side. */
const stay = (direction: Direction, view: number | undefined): RemoteProps => {
  if (Platform.OS === 'android') {
    return direction === 'row'
      ? { nextFocusLeft: view, nextFocusRight: view }
      : { nextFocusUp: view, nextFocusDown: view };
  }
  return direction === 'row'
    ? { isTVSelectable: true, trapFocusLeft: true, trapFocusRight: true }
    : { isTVSelectable: true, trapFocusUp: true, trapFocusDown: true };
};

/** `long` and `swipe` come before the name of the arrow: `longLeft`. */
const splitKey = (eventType: string): readonly [kind: string, arrow: string] => {
  const [, kind = '', arrow = ''] = /^(long|swipe)?(.*)$/.exec(eventType) ?? [];
  return [kind, arrow.toLowerCase()];
};

const useRemoteArrows = (
  onArrow: (key: string) => boolean,
  direction: Direction = 'row',
  isDisabled: boolean = false,
): RemoteArrows => {
  const { colors } = useTheme();
  /** The number of the view while it has the focus. */
  const [view, setView] = useState<number | undefined>(undefined);
  const press = useStableHandler(onArrow);
  const isFocused = view !== undefined;

  useEffect(() => {
    if (!isFocused) return undefined;
    let repeating: ReturnType<typeof setInterval> | undefined;
    // An Apple TV tells of a short press when the button comes up again.
    const pressed = Platform.OS === 'android' ? DOWN : UP;
    const stop = listenToRemote(({ eventType, eventKeyAction }) => {
      const [kind, name] = splitKey(eventType);
      const arrow = ARROWS[direction].get(name);
      if (arrow === undefined) return;
      if (kind === 'long') {
        clearInterval(repeating);
        if (eventKeyAction === DOWN) repeating = setInterval(() => press(arrow), REPEAT);
      } else if (kind === 'swipe' || eventKeyAction === pressed) {
        press(arrow);
      }
    });
    return (): void => {
      clearInterval(repeating);
      stop();
    };
  }, [isFocused, press, direction]);

  return {
    keyProps: {
      ...stillOnTv,
      ...(!isDisabled && stay(direction, view)),
      onFocus: ({ nativeEvent }: FocusEvent): void => setView(nativeEvent.target),
      onBlur: (): void => setView(undefined),
    },
    ring: isFocused ? { outlineOffset: 2, ...focusRing(colors) } : undefined,
  };
};

export { useRemoteArrows };
