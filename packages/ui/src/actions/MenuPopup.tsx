import { type FC, type ReactNode, type RefObject } from 'react';
import { type HostInstance } from 'react-native';

import { Popup } from '../base';
import { useFontScale } from '../theme';
import { menuHeight, MenuList, type MenuListProps } from './MenuList';

interface MenuPopupProps extends MenuListProps {
  readonly open: boolean;
  readonly anchorRef: RefObject<HostInstance | null>;
  readonly spotlight?: ReactNode;
}

/** The menu that hangs on a button. `Menu` adds the button. */
const MenuPopup: FC<MenuPopupProps> = ({ open, anchorRef, spotlight, ...listProps }) => {
  const fontScale = useFontScale();

  return (
    <Popup
      open={open}
      onClose={listProps.onClose}
      anchorRef={anchorRef}
      height={menuHeight(listProps.items.length, fontScale)}
      spotlight={spotlight}
    >
      <MenuList {...listProps} />
    </Popup>
  );
};

export { MenuPopup, type MenuPopupProps };
