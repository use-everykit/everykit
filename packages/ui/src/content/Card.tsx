import { type FC, type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewProps, type ViewStyle } from 'react-native';

import { ALONE, PlaceContext, usePlaceStyle } from '../base';
import { useTheme } from '../theme';

interface CardProps extends ViewProps {
  readonly children: ReactNode;
  readonly style?: StyleProp<ViewStyle>;
}

const Card: FC<CardProps> = ({ children, style, ...viewProps }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <View {...viewProps} style={[styles.card, place, { backgroundColor: colors.surface }, style]}>
      <PlaceContext value={ALONE}>{children}</PlaceContext>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { padding: 18, gap: 10 },
});

export { Card, type CardProps };
