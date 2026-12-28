import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '../theme';

interface RadioMarkProps {
  readonly checked: boolean;
}

const RadioMark: FC<RadioMarkProps> = ({ checked }) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.ring,
        checked
          ? { backgroundColor: colors.primary }
          : { backgroundColor: colors.canvas, borderWidth: 2, borderColor: colors.line },
      ]}
    >
      {checked && <View style={[styles.dot, { backgroundColor: colors.onPrimary }]} />}
    </View>
  );
};

const styles = StyleSheet.create({
  ring: {
    width: 27,
    height: 27,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: { width: 11, height: 11, borderRadius: 6 },
});

export { RadioMark, type RadioMarkProps };
