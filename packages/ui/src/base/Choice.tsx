import { memo, useRef, type FC, type ReactNode, type Ref } from 'react';
import {
  Platform,
  StyleSheet,
  type HostInstance,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useFirstFocus } from './firstFocus';
import { Pressable } from './Pressable';

interface ChoiceProps {
  readonly ref?: Ref<HostInstance> | undefined;
  readonly role: 'checkbox' | 'radio' | 'switch';
  readonly label: string;
  readonly checked: boolean | 'mixed';
  readonly disabled?: boolean;
  /** Set to false when the style itself shows that it is disabled. */
  readonly fades?: boolean;
  /** Whether the tab key stops here on the web, for a radio button in a group with `radioKeys`. */
  readonly isTabStop?: boolean;
  readonly onPress: () => void;
  readonly onFocus?: () => void;
  readonly onBlur?: () => void;
  readonly style?: StyleProp<ViewStyle>;
  readonly children: ReactNode;
}

/** On the web, Pressable reacts to the space bar only when its role is button. */
const spaceBarProps = (onPress: () => void): PressableProps =>
  Platform.OS === 'web'
    ? {
        onKeyDownCapture: (event): void => {
          if (event.nativeEvent.key === ' ') event.preventDefault();
        },
        onKeyUp: (event): void => {
          if (event.nativeEvent.key === ' ') onPress();
        },
      }
    : {};

/** Anything that can be on or off. */
const Choice: FC<ChoiceProps> = ({
  ref,
  role,
  label,
  checked,
  disabled = false,
  fades = true,
  isTabStop,
  onPress,
  onFocus,
  onBlur,
  style,
  children,
}) => {
  const node = useRef<HostInstance>(null);
  useFirstFocus(node, role === 'radio' && checked === true);

  return (
    <Pressable
      // The `ref` prop only serves arrow keys on the web, so a TV can use its own.
      ref={Platform.isTV ? node : ref}
      {...(!disabled && spaceBarProps(onPress))}
      {...(Platform.OS === 'web' && isTabStop !== undefined && { tabIndex: isTabStop ? 0 : -1 })}
      role={role}
      aria-label={label}
      aria-checked={checked}
      aria-disabled={disabled}
      disabled={disabled}
      onPress={onPress}
      onFocus={onFocus}
      onBlur={onBlur}
      style={({ pressed }) => [
        style,
        pressed && styles.pressed,
        disabled && fades && styles.disabled,
      ]}
    >
      {children}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  pressed: { opacity: 0.75 },
  disabled: { opacity: 0.45 },
});

const MemoChoice = memo(Choice);

export { MemoChoice as Choice, type ChoiceProps };
