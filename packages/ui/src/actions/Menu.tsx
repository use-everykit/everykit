import { useContext, useRef, useState, type FC, type ReactNode } from 'react';
import { StyleSheet, View, type HostInstance } from 'react-native';

import { PlaceContext } from '../base';
import { type MenuItem } from './MenuList';
import { MenuPopup } from './MenuPopup';

/** Goes on the button that opens the menu. */
interface MenuTrigger {
  readonly onPress: () => void;
  readonly 'aria-expanded': boolean;
}

interface MenuProps {
  /** Read aloud when the menu opens. */
  readonly label: string;
  readonly items: readonly MenuItem[];
  readonly children: (trigger: MenuTrigger) => ReactNode;
}

/** `<Menu label="Options" items={items}>{(trigger) => <Button {...trigger}>Options</Button>}</Menu>` */
const Menu: FC<MenuProps> = ({ label, items, children }) => {
  const anchor = useRef<HostInstance>(null);
  const { equal } = useContext(PlaceContext);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <View ref={anchor} collapsable={false} style={equal && styles.equal}>
      {children({ onPress: () => setIsOpen(true), 'aria-expanded': isOpen })}
      <MenuPopup
        open={isOpen}
        onClose={() => setIsOpen(false)}
        anchorRef={anchor}
        label={label}
        items={items}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  equal: { flex: 1 },
});

export { Menu, type MenuProps, type MenuTrigger };
