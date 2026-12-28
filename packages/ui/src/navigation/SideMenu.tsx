import { type FC, type ReactElement, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Overlay, Pressable, ScrollView, Text, useInsets, useWindowSize } from '../base';
import { Badge } from '../content';
import { Icon } from '../icons';
import { useTheme } from '../theme';
import { currentPage } from './currentPage';
import { type TabOption } from './TabButton';

interface SideMenuProps<Value extends string> {
  readonly label: string;
  readonly open: boolean;
  readonly onClose: () => void;
  /** On top, such as whose account it is. */
  readonly header?: ReactNode;
  readonly options: readonly TabOption<Value>[];
  readonly value: Value;
  /** The menu closes on its own. */
  readonly onChange: (value: Value) => void;
}

interface PageRowProps {
  readonly option: TabOption<string>;
  readonly isCurrent: boolean;
  readonly onPress: () => void;
}

/** Leaves enough of the page to press beside the menu. */
const PAGE_BESIDE: number = 56;

const PageRow: FC<PageRowProps> = ({ option, isCurrent, onPress }) => {
  const { colors } = useTheme();
  const { label, icon, badge = 0 } = option;
  const color = isCurrent ? 'onTint' : 'ink';

  return (
    <Pressable
      {...currentPage(isCurrent)}
      role="link"
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        isCurrent && { backgroundColor: colors.tint },
        pressed && styles.pressed,
      ]}
    >
      <Icon name={icon} color={color} />
      <Text weight={isCurrent ? 'semibold' : 'regular'} color={color} style={styles.label}>
        {label}
      </Text>
      {badge > 0 && <Badge count={badge} />}
    </Pressable>
  );
};

const SideMenu = <Value extends string>({
  label,
  open,
  onClose,
  header,
  options,
  value,
  onChange,
}: SideMenuProps<Value>): ReactElement => {
  const { colors, corners } = useTheme();
  const { width } = useWindowSize();
  const { top, bottom, start } = useInsets();
  const corner = corners.outer * 1.65;

  return (
    <Overlay open={open} onClose={onClose} label={label} placement="start">
      <View
        style={[
          styles.menu,
          {
            width: Math.min(320 + start, width - PAGE_BESIDE),
            borderTopEndRadius: corner,
            borderBottomEndRadius: corner,
            backgroundColor: colors.canvas,
          },
        ]}
      >
        <ScrollView
          contentContainerStyle={[
            styles.content,
            { paddingTop: top + 18, paddingBottom: bottom + 18, paddingStart: start + 14 },
          ]}
        >
          {header !== undefined && <View style={styles.header}>{header}</View>}
          <View role="navigation" aria-label={label} style={styles.rows}>
            {options.map((option) => (
              <PageRow
                key={option.value}
                option={option}
                isCurrent={option.value === value}
                onPress={() => {
                  onClose();
                  onChange(option.value);
                }}
              />
            ))}
          </View>
        </ScrollView>
      </View>
    </Overlay>
  );
};

const styles = StyleSheet.create({
  menu: { flex: 1, overflow: 'hidden' },
  content: { gap: 14, paddingEnd: 14 },
  header: { paddingHorizontal: 4 },
  rows: { gap: 5 },
  row: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  label: { flex: 1 },
  pressed: { opacity: 0.75 },
});

export { SideMenu, type SideMenuProps };
