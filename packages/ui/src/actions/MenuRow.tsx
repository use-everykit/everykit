import { useEffect, useRef, type FC } from 'react';
import { StyleSheet, type HostInstance } from 'react-native';

import {
  Pressable,
  RING_INSIDE,
  takeFocus,
  Text,
  useFirstFocus,
  usePlaceStyle,
  type ArrowKeyProps,
} from '../base';
import { Icon, type IconName } from '../icons';
import { useTheme } from '../theme';

interface MenuRowProps extends ArrowKeyProps {
  readonly label: string;
  readonly icon?: IconName;
  readonly danger?: boolean;
  readonly disabled?: boolean;
  readonly selected?: boolean;
  readonly isFolder?: boolean;
  /** The row on top of a second level, which leads back. */
  readonly isHeading?: boolean;
  readonly takesFocus?: boolean;
  readonly isIconAtEnd?: boolean;
  readonly onPress: () => void;
}

const MENU_ROW_HEIGHT: number = 50;

const MenuRow: FC<MenuRowProps> = ({
  ref,
  onKeyDownCapture,
  label,
  icon,
  danger = false,
  disabled = false,
  selected = false,
  isFolder = false,
  isHeading = false,
  takesFocus = false,
  isIconAtEnd = false,
  onPress,
}) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();
  const node = useRef<HostInstance>(null);
  useFirstFocus(node, selected);
  const isTinted = isHeading || selected;
  const color = disabled ? 'muted' : danger ? 'bad' : isTinted ? 'onTint' : 'ink';
  const fill = !isTinted ? 'surface' : danger ? 'badTint' : 'tint';
  const mark = icon !== undefined && <Icon name={icon} size={19} color={color} />;

  useEffect(() => {
    if (takesFocus && node.current !== null) takeFocus(node.current);
  }, [takesFocus]);

  return (
    <Pressable
      ref={(host) => {
        node.current = host;
        ref(host);
      }}
      onKeyDownCapture={onKeyDownCapture}
      role="menuitem"
      tabIndex={0}
      aria-disabled={disabled}
      aria-expanded={isFolder ? false : isHeading ? true : undefined}
      aria-selected={selected}
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        place,
        { backgroundColor: colors[fill] },
        pressed && !disabled && styles.pressed,
      ]}
    >
      {!isIconAtEnd && mark}
      <Text weight={isHeading ? 'semibold' : 'regular'} color={color} style={styles.label}>
        {label}
      </Text>
      {isIconAtEnd && mark}
      {isFolder && <Icon name="next" size={19} color="muted" />}
      {selected && <Icon name="check" size={19} color={color} />}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  row: {
    minHeight: MENU_ROW_HEIGHT,
    outlineOffset: RING_INSIDE,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  label: { flexGrow: 1, flexShrink: 1 },
  pressed: { opacity: 0.75 },
});

export { MENU_ROW_HEIGHT, MenuRow, type MenuRowProps };
