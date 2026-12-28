import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { usePlaceStyle } from '../base';
import { useTheme, type ColorName } from '../theme';

interface PictureProps {
  readonly height: number;
  /** Shows until the photo or map is there. */
  readonly color?: ColorName;
  readonly children: ReactNode;
}

/** Holds the photo or map at the top of a card. */
const Picture: FC<PictureProps> = ({ height, color = 'tint', children }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <View style={[styles.picture, place, { height, backgroundColor: colors[color] }]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  picture: { overflow: 'hidden' },
});

export { Picture, type PictureProps };
