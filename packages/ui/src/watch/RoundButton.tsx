import { useRef, type FC, type ReactNode, type RefObject } from 'react';
import { StyleSheet, type HostInstance } from 'react-native';

import { buttonLook } from '../actions';
import { Pressable, useFirstFocus } from '../base';
import { useTheme, type ColorName } from '../theme';
import { type WatchButtonVariant } from './WatchButton';

interface RoundButtonProps {
  readonly ref?: RefObject<HostInstance | null>;
  readonly label: string;
  readonly variant?: WatchButtonVariant;
  readonly diameter?: number;
  readonly busy?: boolean;
  readonly disabled?: boolean;
  readonly onPress: () => void;
  readonly children: (color: ColorName) => ReactNode;
}

/** The least that a finger needs. A smaller button also takes presses just beside it. */
const TARGET: number = 48;

/** A circle around an icon or a few letters. */
const RoundButton: FC<RoundButtonProps> = ({
  ref,
  label,
  variant = 'secondary',
  diameter = 52,
  busy = false,
  disabled = false,
  onPress,
  children,
}) => {
  const { colors } = useTheme();
  const own = useRef<HostInstance>(null);
  const node = ref ?? own;
  const isOff = disabled || busy;
  useFirstFocus(node, !isOff);
  const { background = 'surface', foreground } = buttonLook(variant, isOff);

  return (
    <Pressable
      ref={node}
      role="button"
      aria-label={label}
      aria-busy={busy}
      aria-disabled={isOff}
      disabled={isOff}
      hitSlop={Math.max(0, (TARGET - diameter) / 2)}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          width: diameter,
          height: diameter,
          borderRadius: diameter / 2,
          backgroundColor: colors[background],
        },
        pressed && styles.pressed,
      ]}
    >
      {children(foreground)}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: { alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.75 },
});

export { RoundButton, type RoundButtonProps };
