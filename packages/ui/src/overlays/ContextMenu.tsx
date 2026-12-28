import { useRef, useState, type FC, type ReactNode } from 'react';
import { Platform, StyleSheet, type HostInstance } from 'react-native';

import { MenuPopup, type MenuItem } from '../actions';
import { Pressable } from '../base';

interface ContextMenuProps {
  /** What the children show, such as "Photo of the harbour at Vis". */
  readonly label: string;
  readonly items: readonly MenuItem[];
  /** A short press opens the menu too when this is left out. */
  readonly onPress?: () => void;
  readonly children: ReactNode;
}

const HOLD_TIME: number = 400;

/** A menu that opens on press and hold, or with the right button of a mouse. */
const ContextMenu: FC<ContextMenuProps> = ({ label, items, onPress, children }) => {
  const anchor = useRef<HostInstance>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const open = (): void => setIsOpen(true);

  const rightClick = {
    onContextMenu: (event: Event): void => {
      event.preventDefault();
      open();
    },
  };

  return (
    <>
      <Pressable
        {...(Platform.OS === 'web' && rightClick)}
        ref={anchor}
        role="button"
        aria-label={label}
        aria-expanded={isOpen}
        delayLongPress={HOLD_TIME}
        onLongPress={open}
        onPress={onPress ?? open}
        accessibilityActions={[{ name: 'longpress' }]}
        onAccessibilityAction={open}
        style={({ pressed }) => pressed && styles.pressed}
      >
        {children}
      </Pressable>
      <MenuPopup
        open={isOpen}
        onClose={() => setIsOpen(false)}
        anchorRef={anchor}
        label={label}
        items={items}
        hasIconsAtEnd
        spotlight={children}
      />
    </>
  );
};

const styles = StyleSheet.create({
  pressed: { opacity: 0.75 },
});

export { ContextMenu, type ContextMenuProps };
