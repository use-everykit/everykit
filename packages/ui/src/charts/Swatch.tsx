import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme, type ColorName } from '../theme';

interface SwatchProps {
  readonly color: ColorName;
}

const Swatch: FC<SwatchProps> = ({ color }) => {
  const { colors } = useTheme();
  return <View style={[styles.swatch, { backgroundColor: colors[color] }]} />;
};

const styles = StyleSheet.create({
  swatch: { width: 14, height: 14, borderRadius: 5 },
});

export { Swatch, type SwatchProps };
