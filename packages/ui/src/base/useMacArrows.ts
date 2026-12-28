import { useState } from 'react';
import { type KeyDownEvent, type ViewStyle } from 'react-native';

import { useTheme } from '../theme';
import { claimKeys, NO_SYSTEM_RING, ringAround, type MacKeyProps } from './macKeys';

interface MacArrows {
  readonly keyProps: MacKeyProps;
  readonly ring: ViewStyle | undefined;
}

const KEYS: MacKeyProps = claimKeys(
  'ArrowLeft',
  'ArrowRight',
  'ArrowUp',
  'ArrowDown',
  'Home',
  'End',
  'PageUp',
  'PageDown',
);

const useMacArrows = (onArrow: (key: string) => boolean): MacArrows => {
  const { colors } = useTheme();
  const [isFocused, setIsFocused] = useState<boolean>(false);

  return {
    keyProps: {
      ...NO_SYSTEM_RING,
      ...KEYS,
      onKeyDown: ({ nativeEvent }: KeyDownEvent): void => void onArrow(nativeEvent.key),
      onFocus: (): void => setIsFocused(true),
      onBlur: (): void => setIsFocused(false),
    },
    ring: isFocused ? ringAround(colors) : undefined,
  };
};

export { useMacArrows };
