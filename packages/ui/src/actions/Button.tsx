import { memo, type FC, type Ref } from 'react';
import {
  StyleSheet,
  type HostInstance,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { Pressable, Text, usePlaceStyle, type TextVariant } from '../base';
import { Icon, type IconName } from '../icons';
import { useTheme } from '../theme';
import {
  buttonLook,
  CORNER_SCALE,
  extraTouchArea,
  HEIGHTS,
  type ButtonSize,
  type ButtonVariant,
} from './buttonLook';

interface ButtonProps extends Omit<PressableProps, 'children' | 'disabled' | 'style'> {
  readonly ref?: Ref<HostInstance>;
  readonly children: string;
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly icon?: IconName;
  /** After the text, such as an arrow to the next step. */
  readonly trailingIcon?: IconName;
  /** While its work is under way. Shows a clock and takes no presses. */
  readonly busy?: boolean;
  readonly disabled?: boolean;
  readonly style?: StyleProp<ViewStyle>;
}

const TEXT: Readonly<Record<ButtonSize, TextVariant>> = {
  small: 'label',
  medium: 'body',
  large: 'heading',
};

const Button: FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'medium',
  icon,
  trailingIcon,
  busy = false,
  disabled = false,
  style,
  ...pressableProps
}) => {
  const { colors, corners } = useTheme();
  const place = usePlaceStyle(corners.outer * CORNER_SCALE[size]);
  const isOff = disabled || busy;
  const { background, foreground } = buttonLook(variant, isOff);
  const leadingIcon = busy ? 'clock' : icon;

  return (
    <Pressable
      role="button"
      hitSlop={extraTouchArea(size)}
      {...pressableProps}
      aria-busy={busy}
      aria-disabled={isOff}
      disabled={isOff}
      style={({ pressed }) => [
        styles.button,
        styles[size],
        place,
        background !== undefined && { backgroundColor: colors[background] },
        variant === 'outline' && !isOff && { borderWidth: 1.5, borderColor: colors.line },
        variant === 'plain' && styles.plain,
        pressed && styles.pressed,
        style,
      ]}
    >
      {leadingIcon !== undefined && (
        <Icon name={leadingIcon} size={size === 'small' ? 19 : 24} color={foreground} />
      )}
      <Text
        variant={TEXT[size]}
        weight="semibold"
        color={foreground}
        role="presentation"
        style={[styles.label, variant === 'plain' && styles.underlined]}
      >
        {children}
      </Text>
      {trailingIcon !== undefined && <Icon name={trailingIcon} size={19} color={foreground} />}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 8,
  },
  small: { minHeight: HEIGHTS.small, paddingHorizontal: 15, paddingVertical: 5 },
  medium: { minHeight: HEIGHTS.medium, paddingHorizontal: 22 },
  large: { minHeight: HEIGHTS.large, paddingHorizontal: 28 },
  plain: { paddingHorizontal: 10 },
  pressed: { opacity: 0.75 },
  label: { flexShrink: 1, textAlign: 'center' },
  underlined: { textDecorationLine: 'underline' },
});

const MemoButton = memo(Button);

export { MemoButton as Button, type ButtonProps };
