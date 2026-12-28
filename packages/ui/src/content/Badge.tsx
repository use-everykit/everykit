import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text, useNumber } from '../base';
import { useTheme } from '../theme';

interface BadgeProps {
  readonly count: number;
  /** Larger counts read as this one with a plus. */
  readonly max?: number;
  /** Read aloud in place of the bare number, such as "3 unread messages". */
  readonly label?: string;
}

const Badge: FC<BadgeProps> = ({ count, max = 99, label }) => {
  const { colors } = useTheme();
  const number = useNumber();
  const shown = count > max ? `${number(max)}+` : number(count);

  return (
    <View style={[styles.badge, { backgroundColor: colors.bad }]}>
      <Text
        weight="semibold"
        color="onBad"
        maxFontSizeMultiplier={1.4}
        aria-label={label ?? shown}
        style={styles.count}
      >
        {shown}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    minWidth: 22,
    minHeight: 22,
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    paddingHorizontal: 7,
  },
  count: { fontSize: 13, lineHeight: 18 },
});

const MemoBadge = memo(Badge);

export { MemoBadge as Badge, type BadgeProps };
