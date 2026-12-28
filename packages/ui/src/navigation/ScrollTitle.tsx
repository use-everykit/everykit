import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '../base';
import { type HeaderScroll } from './useHeaderScroll';

interface ScrollTitleProps {
  readonly children: string;
  /** From `useHeaderScroll`. */
  readonly scroll: HeaderScroll;
}

/** The large title of a `ScrollHeader`, as the first thing in the list. */
const ScrollTitle: FC<ScrollTitleProps> = ({ children, scroll }) => {
  return (
    <View onLayout={scroll.onTitleLayout} style={styles.title}>
      <Text variant="display">{children}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  title: { paddingTop: 4, paddingBottom: 14 },
});

export { ScrollTitle, type ScrollTitleProps };
