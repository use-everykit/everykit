import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme, type ColorName } from '../theme';

interface BarPart {
  readonly amount: number;
  readonly color: ColorName;
}

interface PartsBarProps {
  readonly parts: readonly BarPart[];
  readonly height: number;
}

/** One bar cut into parts. The text around it says what they are. */
const PartsBar: FC<PartsBarProps> = ({ parts, height }) => {
  const { colors } = useTheme();
  const total = parts.reduce((sum, { amount }) => sum + amount, 0);

  return (
    <View style={[styles.bar, { height }]}>
      {parts
        .filter(({ amount }) => amount > 0)
        .map(({ amount, color }, index) => (
          <View
            key={index}
            style={[styles.part, { flexGrow: amount / total, backgroundColor: colors[color] }]}
          />
        ))}
    </View>
  );
};

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', gap: 2, overflow: 'hidden', borderRadius: 11 },
  part: { flexBasis: 0, minWidth: 4, borderRadius: 3 },
});

export { PartsBar, type BarPart, type PartsBarProps };
