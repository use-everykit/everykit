import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text, useNumber } from '../base';
import { useLabels, useTheme } from '../theme';
import { Avatar, SIDES, type AvatarProps } from './Avatar';

type Person = Pick<AvatarProps, 'name' | 'source' | 'variant'>;

interface AvatarGroupProps {
  readonly people: readonly Person[];
  /** The others are counted in a circle at the end. */
  readonly max?: number;
}

const RING: number = 3;
const OVERLAP: number = 6;

const AvatarGroup: FC<AvatarGroupProps> = ({ people, max = 3 }) => {
  const number = useNumber();
  const { colors } = useTheme();
  const labels = useLabels();
  const others = people.length - max;
  const ring = { backgroundColor: colors.canvas };

  return (
    <View style={styles.row}>
      {people.slice(0, max).map((person, index) => (
        <View key={`${person.name}${index}`} style={[styles.ring, ring]}>
          <Avatar {...person} />
        </View>
      ))}
      {others > 0 && (
        <View style={[styles.ring, ring]}>
          <View
            accessible
            role="img"
            aria-label={labels.moreCount(others)}
            style={[styles.others, { backgroundColor: colors.tint }]}
          >
            <Text
              weight="semibold"
              color="onTint"
              allowFontScaling={false}
              aria-hidden
              style={styles.count}
            >
              {`+${number(others)}`}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', margin: -RING },
  ring: { marginEnd: -OVERLAP - 2 * RING, padding: RING, borderRadius: SIDES.medium / 2 + RING },
  others: {
    width: SIDES.medium,
    height: SIDES.medium,
    borderRadius: SIDES.medium / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  count: { fontSize: 14, lineHeight: 20 },
});

export { AvatarGroup, type AvatarGroupProps, type Person };
