import { memo, type FC } from 'react';
import { StyleSheet, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

import { Pressable, usePlaceStyle } from '../base';
import { Icon, type IconMark, type IconName, type IconVariant } from '../icons';
import { useTheme } from '../theme';
import {
  buttonLook,
  CORNER_SCALE,
  extraTouchArea,
  HEIGHTS,
  type ButtonSize,
  type ButtonVariant,
} from './buttonLook';

interface IconButtonProps extends Omit<PressableProps, 'children' | 'disabled' | 'style'> {
  readonly icon: IconName;
  /** Read aloud by screen readers. */
  readonly label: string;
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly iconVariant?: IconVariant;
  readonly mark?: IconMark;
  readonly disabled?: boolean;
  readonly style?: StyleProp<ViewStyle>;
}

const IconButton: FC<IconButtonProps> = ({
  icon,
  label,
  variant = 'secondary',
  size = 'medium',
  iconVariant = 'line',
  mark,
  disabled = false,
  style,
  ...pressableProps
}) => {
  const { colors, corners } = useTheme();
  const place = usePlaceStyle(corners.outer * CORNER_SCALE[size]);
  const { background, foreground } = buttonLook(variant, disabled);

  return (
    <Pressable
      role="button"
      hitSlop={extraTouchArea(size)}
      {...pressableProps}
      aria-label={label}
      aria-disabled={disabled}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        { minWidth: HEIGHTS[size], minHeight: HEIGHTS[size] },
        place,
        background !== undefined && { backgroundColor: colors[background] },
        variant === 'outline' && !disabled && { borderWidth: 1.5, borderColor: colors.line },
        pressed && styles.pressed,
        style,
      ]}
    >
      <Icon
        name={icon}
        variant={iconVariant}
        size={size === 'small' ? 19 : 24}
        color={foreground}
        mark={mark}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: { alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.75 },
});

const MemoIconButton = memo(IconButton);

export { MemoIconButton as IconButton, type IconButtonProps };
