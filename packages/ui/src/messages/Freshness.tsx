import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Pressable, Text, usePlaceStyle, useRoomForWords } from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';

interface FreshnessProps {
  /** How old it is, such as "Saved 3 hours ago". */
  readonly children: string;
  /** Leave it out when there is nothing newer to get. */
  readonly onRefresh?: (() => void) | undefined;
}

/** Put it in a `Group` with the content it describes to join the two. */
const Freshness: FC<FreshnessProps> = ({ children, onRefresh }) => {
  const words = useRoomForWords(130);
  const { colors } = useTheme();
  const labels = useLabels();
  const place = usePlaceStyle();
  const isOld = onRefresh !== undefined;
  const color = isOld ? 'warn' : 'good';

  return (
    <View
      style={[styles.bar, place, { backgroundColor: isOld ? colors.warnTint : colors.goodTint }]}
    >
      <Icon name={isOld ? 'history' : 'check'} size={19} color={color} />
      <Text role="status" color={color} style={words}>
        {children}
      </Text>
      {isOld && (
        <Pressable
          role="button"
          onPress={onRefresh}
          hitSlop={4}
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: colors.warn },
            pressed && styles.pressed,
          ]}
        >
          <Text variant="label" color="warnTint">
            {labels.checkNow}
          </Text>
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  bar: {
    minHeight: 54,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    alignContent: 'center',
    columnGap: 11,
    rowGap: 6,
    paddingVertical: 7,
    paddingStart: 16,
    paddingEnd: 7,
  },
  button: {
    minHeight: 40,
    justifyContent: 'center',
    borderRadius: 13,
    paddingHorizontal: 14,
    paddingVertical: 5,
  },
  pressed: { opacity: 0.75 },
});

export { Freshness, type FreshnessProps };
