import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, PART_GAP, ScrollView, useArrowKeys, usePlaceStyle } from '../base';
import { type IconName } from '../icons';
import { useTheme } from '../theme';
import { MENU_ROW_HEIGHT, MenuRow } from './MenuRow';

interface MenuAction {
  readonly label: string;
  readonly icon?: IconName;
  readonly danger?: boolean;
  readonly disabled?: boolean;
  /** Marks the one that is in use, such as the current page or order. */
  readonly selected?: boolean;
  readonly onPress: () => void;
}

/** Opens a second level in place of the first. */
interface MenuFolder {
  readonly label: string;
  readonly icon?: IconName;
  readonly items: readonly MenuAction[];
}

type MenuItem = MenuAction | MenuFolder;

interface MenuListProps {
  readonly label: string;
  readonly items: readonly MenuItem[];
  readonly hasIconsAtEnd?: boolean;
  readonly onClose: () => void;
}

interface MenuLevelProps extends MenuListProps {
  readonly folder: MenuFolder | null;
  /** The one that was open before, whose row gets the focus back. */
  readonly left: MenuFolder | null;
  readonly onOpen: (folder: MenuFolder | null) => void;
}

const BORDER: number = 1.5;
const PADDING: number = 2;

/** How high a menu gets when every label fits on one line. */
const menuHeight = (rows: number, fontScale: number): number =>
  rows * (MENU_ROW_HEIGHT * fontScale + PART_GAP) - PART_GAP + (BORDER + PADDING) * 2;

const MenuLevel: FC<MenuLevelProps> = ({
  label,
  items,
  hasIconsAtEnd = false,
  folder,
  left,
  onOpen,
  onClose,
}) => {
  const hasWayBack = folder !== null;
  const shown: readonly MenuItem[] = folder?.items ?? items;
  const offset = hasWayBack ? 1 : 0;

  const press = (index: number): void => {
    const item = shown[index - offset];
    if (item === undefined) onOpen(null);
    else if ('items' in item) onOpen(item);
    else if (item.disabled !== true) {
      onClose();
      item.onPress();
    }
  };

  const keysFor = useArrowKeys({
    count: shown.length + offset,
    direction: 'column',
    onPress: press,
    onSide: (index, isForward) => {
      const item = shown[index - offset];
      if (!isForward && hasWayBack) onOpen(null);
      if (isForward && item !== undefined && 'items' in item) onOpen(item);
    },
  });

  return (
    <Group role="menu" aria-label={folder?.label ?? label}>
      {hasWayBack && (
        <MenuRow
          {...keysFor(0)}
          label={folder.label}
          icon="back"
          isHeading
          takesFocus
          onPress={() => press(0)}
        />
      )}
      {shown.map((item, index) => (
        <MenuRow
          {...item}
          {...keysFor(index + offset)}
          key={item.label}
          isFolder={'items' in item}
          takesFocus={item === left}
          isIconAtEnd={hasIconsAtEnd}
          onPress={() => press(index + offset)}
        />
      ))}
    </Group>
  );
};

const MenuList: FC<MenuListProps> = (props) => {
  const { colors, corners } = useTheme();
  const place = usePlaceStyle(corners.outer + BORDER + PADDING);
  const [folder, setFolder] = useState<MenuFolder | null>(null);
  const [left, setLeft] = useState<MenuFolder | null>(null);

  const open = (next: MenuFolder | null): void => {
    setLeft(folder);
    setFolder(next);
  };

  return (
    <View
      style={[styles.panel, place, { backgroundColor: colors.canvas, borderColor: colors.line }]}
    >
      <ScrollView style={styles.scroll}>
        <MenuLevel
          {...props}
          key={folder?.label ?? 'top'}
          folder={folder}
          left={left}
          onOpen={open}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  panel: {
    minWidth: 232,
    flexShrink: 1,
    overflow: 'hidden',
    borderWidth: BORDER,
    padding: PADDING,
  },
  scroll: { flexGrow: 0, flexShrink: 1 },
});

export {
  menuHeight,
  MenuList,
  type MenuAction,
  type MenuFolder,
  type MenuItem,
  type MenuListProps,
};
