import { type FC } from 'react';
import { findNodeHandle, Platform, StyleSheet, View, type HostInstance } from 'react-native';

import { SLIDER_ACTIONS, useArrows } from '../base';
import { useIsRtl, useTheme } from '../theme';
import { snap, valueAfterKey, type Scale } from './scale';

interface SliderThumbProps {
  readonly label: string;
  readonly value: number;
  /** The value as it is read aloud, with its unit. */
  readonly text: string;
  readonly scale: Scale;
  readonly disabled: boolean;
  readonly onChange: (value: number) => void;
  /** Gets the native view tag, so that the other thumb can send the remote here. */
  readonly onView?: (view: number | undefined) => void;
  /** View tags for up and down on a TV remote. Left and right change the value. */
  readonly above?: number | undefined;
  readonly below?: number | undefined;
}

/** Its width together with the gaps on both sides. */
const THUMB_ROOM: number = 22;

const SliderThumb: FC<SliderThumbProps> = ({
  label,
  value,
  text,
  scale,
  disabled,
  onChange,
  onView,
  above,
  below,
}) => {
  const { colors } = useTheme();
  const isMirrored = useIsRtl();

  const moveTo = (next: number): void => {
    if (!disabled && next !== value) onChange(next);
  };
  const { keyProps, ring } = useArrows(
    (key) => {
      const next = valueAfterKey(key, value, scale, isMirrored);
      if (next !== undefined) moveTo(next);
      return next !== undefined;
    },
    'row',
    disabled,
  );

  return (
    <View
      {...keyProps}
      {...(Platform.isTV && {
        nextFocusUp: above,
        nextFocusDown: below,
        ref: (view: HostInstance | null): void => onView?.(findNodeHandle(view) ?? undefined),
      })}
      accessible
      role="slider"
      aria-label={label}
      aria-valuemin={scale.min}
      aria-valuemax={scale.max}
      aria-valuenow={value}
      aria-valuetext={text}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      accessibilityActions={SLIDER_ACTIONS}
      onAccessibilityAction={({ nativeEvent }) =>
        moveTo(snap(value + (nativeEvent.actionName === 'increment' ? 1 : -1) * scale.step, scale))
      }
      style={[styles.thumb, { backgroundColor: colors.primary }, ring]}
    />
  );
};

const styles = StyleSheet.create({
  thumb: { width: 14, height: 32, marginHorizontal: 4, borderRadius: 7 },
});

export { SliderThumb, THUMB_ROOM, type SliderThumbProps };
