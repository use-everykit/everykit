import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '../theme';

interface PairDotProps {
  readonly hollow?: boolean;
}

const PairDot: FC<PairDotProps> = ({ hollow = false }) => {
  const { colors } = useTheme();
  return (
    <View
      style={[
        styles.dot,
        {
          borderColor: colors.primary,
          backgroundColor: hollow ? colors.canvas : colors.primary,
        },
      ]}
    />
  );
};

const styles = StyleSheet.create({
  dot: { width: 20, height: 20, borderWidth: 4, borderRadius: 10 },
});

export { PairDot, type PairDotProps };
