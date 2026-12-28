import { type FC } from 'react';
import { StyleSheet } from 'react-native';

import { rowMark } from './pointerCss';
import { ScrollView, type ScrollViewProps } from './ScrollView';

interface SideScrollProps extends Omit<ScrollViewProps, 'horizontal'> {
  /** For buttons that reach its edges. A list cuts off what sticks out, and their ring does. */
  readonly hasRingRoom?: boolean;
}

/** Scrolls sideways. A mouse cannot drag it, so there it gets a thin bar. */
const SideScroll: FC<SideScrollProps> = ({
  hasRingRoom = false,
  style,
  contentContainerStyle,
  ...props
}) => (
  <ScrollView
    {...rowMark}
    horizontal
    showsHorizontalScrollIndicator={false}
    {...props}
    style={[hasRingRoom && styles.wider, style]}
    contentContainerStyle={[hasRingRoom && styles.room, contentContainerStyle]}
  />
);

const styles = StyleSheet.create({
  wider: { margin: -6 },
  room: { padding: 6 },
});

export { SideScroll };
