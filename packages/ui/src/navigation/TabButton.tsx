import { type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Pressable, Text, useNumber, type ArrowKeyProps, type IconOption } from '../base';
import { Badge } from '../content';
import { Icon } from '../icons';
import { useTheme } from '../theme';

interface TabOption<Value extends string> extends IconOption<Value> {
  /** A count, such as messages that are not read yet. */
  readonly badge?: number;
}

interface TabButtonProps extends ArrowKeyProps {
  readonly option: TabOption<string>;
  readonly selected: boolean;
  /** In a side bar only the icon shows. */
  readonly iconOnly: boolean;
  readonly hasLabel: boolean;
  readonly onPress: () => void;
}

const LARGEST_LABEL: number = 1.3;

const TabButton: FC<TabButtonProps> = ({
  option,
  selected,
  iconOnly,
  hasLabel,
  onPress,
  ...keyProps
}): ReactElement => {
  const number = useNumber();
  const { colors } = useTheme();
  const { label, icon, badge = 0 } = option;
  const color = selected ? 'onPrimary' : 'ink';

  return (
    <Pressable
      {...keyProps}
      role="tab"
      aria-label={badge > 0 ? `${label}, ${number(badge)}` : label}
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      onPress={onPress}
      style={({ pressed }) => [
        styles.tab,
        iconOnly ? styles.inSideBar : styles.inBar,
        selected && { backgroundColor: colors.primary },
        pressed && styles.pressed,
      ]}
    >
      <View>
        <Icon name={icon} color={color} />
        {badge > 0 && (
          <View style={styles.badge}>
            <Badge count={badge} />
          </View>
        )}
      </View>
      {hasLabel && (
        <Text
          weight={selected ? 'semibold' : 'regular'}
          color={color}
          maxFontSizeMultiplier={LARGEST_LABEL}
          style={styles.label}
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  tab: { alignItems: 'center', justifyContent: 'center', gap: 2 },
  inBar: { flex: 1, minHeight: 56, borderRadius: 19, paddingVertical: 4 },
  inSideBar: { width: 56, minHeight: 50, borderRadius: 17 },
  badge: { position: 'absolute', top: -8, start: 14 },
  label: { fontSize: 13, lineHeight: 18, textAlign: 'center' },
  pressed: { opacity: 0.75 },
});

export { LARGEST_LABEL, TabButton, type TabOption };
