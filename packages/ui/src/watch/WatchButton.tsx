import { memo, useRef, type FC } from 'react';
import { StyleSheet, type HostInstance } from 'react-native';

import { buttonLook } from '../actions';
import { Pressable, useFirstFocus } from '../base';
import { Icon, type IconName } from '../icons';
import { useTheme } from '../theme';
import { useRowStyle } from './useRowStyle';
import { WatchText } from './WatchText';

type WatchButtonVariant = 'primary' | 'secondary' | 'danger';

interface WatchButtonProps {
  readonly children: string;
  readonly variant?: WatchButtonVariant;
  readonly icon?: IconName;
  /** While its work is under way. Shows a clock and takes no presses. */
  readonly busy?: boolean;
  readonly disabled?: boolean;
  readonly onPress: () => void;
}

/** As wide as the screen. Joins others in a `WatchList`. */
const WatchButton: FC<WatchButtonProps> = ({
  children,
  variant = 'primary',
  icon,
  busy = false,
  disabled = false,
  onPress,
}) => {
  const { colors } = useTheme();
  const row = useRowStyle();
  const node = useRef<HostInstance>(null);
  const isOff = disabled || busy;
  useFirstFocus(node, !isOff);
  const { background = 'surface', foreground } = buttonLook(variant, isOff);
  const shownIcon = busy ? 'clock' : icon;

  return (
    <Pressable
      ref={node}
      role="button"
      aria-busy={busy}
      aria-disabled={isOff}
      disabled={isOff}
      onPress={onPress}
      style={({ pressed }) => [
        row,
        styles.button,
        { backgroundColor: colors[background] },
        pressed && styles.pressed,
      ]}
    >
      {shownIcon !== undefined && <Icon name={shownIcon} size={22} color={foreground} />}
      <WatchText weight="semibold" color={foreground} style={styles.label}>
        {children}
      </WatchText>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: { justifyContent: 'center' },
  label: { flexShrink: 1, textAlign: 'center' },
  pressed: { opacity: 0.75 },
});

const MemoWatchButton = memo(WatchButton);

export { MemoWatchButton as WatchButton, type WatchButtonProps, type WatchButtonVariant };
