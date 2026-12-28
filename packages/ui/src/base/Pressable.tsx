import { useState, type ComponentType, type FC, type Ref } from 'react';
import {
  Platform,
  Pressable as NativePressable,
  StyleSheet,
  type HostInstance,
  type PressableProps as NativePressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '../theme';
import { centeredOnTv } from './centeredOnTv';
import { RING } from './focusRing';
import { NO_SYSTEM_RING, ringInside } from './macKeys';
import { pressMark } from './pointerCss';
import { rememberFocus } from './remoteFocus';
import { stillOnTv } from './stillOnTv';

interface PressableProps extends NativePressableProps {
  readonly ref?: Ref<HostInstance> | undefined;
}

const MarkedPressable: FC<PressableProps> = (props) => (
  <NativePressable {...pressMark} {...props} />
);

/** An iPad lifts it below the pointer. */
const LiftedPressable: FC<PressableProps> = ({ style, ...props }) => (
  <NativePressable
    {...props}
    style={(state): StyleProp<ViewStyle> => [
      styles.lifted,
      typeof style === 'function' ? style(state) : style,
    ]}
  />
);

/** Gets a ring from the remote of a TV or from a keyboard. A finger never focuses it. */
const RingedPressable: FC<PressableProps> = ({ style, onFocus, onBlur, ...props }) => {
  const { colors } = useTheme();
  const [isFocused, setIsFocused] = useState<boolean>(false);

  return (
    <NativePressable
      {...stillOnTv}
      {...centeredOnTv}
      {...props}
      onFocus={(event) => {
        setIsFocused(true);
        rememberFocus(event.currentTarget);
        onFocus?.(event);
      }}
      onBlur={(event) => {
        setIsFocused(false);
        onBlur?.(event);
      }}
      style={(state): StyleProp<ViewStyle> => [
        // Before the style, which may have corners and an offset and a color of its own.
        isFocused && [styles.ringed, { outlineColor: colors.ink }],
        typeof style === 'function' ? style(state) : style,
        isFocused && RING,
      ]}
    />
  );
};

/** The Mac focuses it with the tab key, never with a click. Its own ring would lie on neighbors. */
const MacPressable: FC<PressableProps> = ({ style, onFocus, onBlur, ...props }) => {
  const { colors } = useTheme();
  const [isFocused, setIsFocused] = useState<boolean>(false);

  return (
    <NativePressable
      {...NO_SYSTEM_RING}
      {...props}
      onFocus={(event) => {
        setIsFocused(true);
        onFocus?.(event);
      }}
      onBlur={(event) => {
        setIsFocused(false);
        onBlur?.(event);
      }}
      style={(state): StyleProp<ViewStyle> => [
        isFocused && styles.ringed,
        typeof style === 'function' ? style(state) : style,
        isFocused && ringInside(colors),
      ]}
    />
  );
};

const pressableFor = (): ComponentType<PressableProps> => {
  if (Platform.OS === 'web') return MarkedPressable;
  if (Platform.OS === 'macos') return MacPressable;
  if (Platform.OS === 'android' || Platform.isTV) return RingedPressable;
  return Platform.OS === 'ios' && Platform.isPad ? LiftedPressable : NativePressable;
};

const styles = StyleSheet.create({
  lifted: { cursor: 'pointer' },
  ringed: { borderRadius: 10, outlineOffset: 2 },
});

/** React Native's Pressable with hover and focus styles. */
const Pressable = pressableFor();

export { Pressable, type PressableProps };
