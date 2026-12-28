import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group } from '../base';
import { type IconName } from '../icons';
import { useLabels } from '../theme';
import { IconButton } from './IconButton';
import { Menu } from './Menu';
import { type MenuItem } from './MenuList';
import { shownInToolbar } from './toolbarRoom';

/** An icon that does something. */
interface IconAction {
  readonly icon: IconName;
  readonly label: string;
  readonly disabled?: boolean;
  readonly onPress: () => void;
}

interface ToolbarProps {
  readonly label: string;
  /** Those that do not fit move behind the "more" button. */
  readonly items: readonly IconAction[];
  /** Always behind the "more" button. */
  readonly overflow?: readonly MenuItem[];
}

const Toolbar: FC<ToolbarProps> = ({ label, items, overflow = [] }) => {
  const labels = useLabels();
  const [width, setWidth] = useState<number>(Infinity);
  const shown = shownInToolbar(items.length, width, overflow.length > 0);
  const hidden: readonly MenuItem[] = [...items.slice(shown), ...overflow];

  return (
    <View
      onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}
      style={width === Infinity && styles.unmeasured}
    >
      <Group direction="row" role="toolbar" aria-label={label} style={styles.group}>
        {items.slice(0, shown).map((item) => (
          <IconButton key={item.label} {...item} />
        ))}
        {hidden.length > 0 && (
          <Menu label={labels.more} items={hidden}>
            {(trigger) => <IconButton {...trigger} icon="more" label={labels.more} />}
          </Menu>
        )}
      </Group>
    </View>
  );
};

const styles = StyleSheet.create({
  group: { alignSelf: 'flex-start' },
  // Until then all buttons are there, which may be more than the page is wide.
  unmeasured: { overflow: 'hidden' },
});

export { Toolbar, type IconAction, type ToolbarProps };
