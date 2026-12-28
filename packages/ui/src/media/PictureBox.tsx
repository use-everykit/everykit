import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

interface PictureBoxProps {
  /** Width divided by height. */
  readonly ratio: number;
  readonly children?: ReactNode;
}

const LARGEST_HEIGHT: number = 480;

/**
 * As wide as there is room for, up to a height that still fits in a window. It takes two views, as
 * React Native works out the height from the ratio before it looks at the largest width.
 */
const PictureBox: FC<PictureBoxProps> = ({ ratio, children }) => (
  <View style={[styles.widest, { maxWidth: LARGEST_HEIGHT * ratio }]}>
    <View style={[styles.picture, { aspectRatio: ratio }]}>{children}</View>
  </View>
);

const styles = StyleSheet.create({
  widest: { width: '100%', alignSelf: 'center' },
  picture: { width: '100%', overflow: 'hidden' },
});

export { PictureBox };
