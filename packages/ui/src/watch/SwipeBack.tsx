import { useEffect, useRef, type FC, type ReactNode } from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type ScrollViewInstance,
} from 'react-native';

import { DirectionRoot, leftToRight } from '../base';

interface SwipeBackProps {
  readonly width: number;
  readonly height: number;
  readonly onBack: () => void;
  readonly children: ReactNode;
}

/** How long `onBack` has to close the page before it scrolls back into view. */
const STAYED: number = 500;

/**
 * Goes back when the page is swiped to the right.
 *
 * Wear OS takes that swipe to close the whole app, whatever page is open, but leaves it to anything
 * below the finger that can scroll that way. So the page lies beside an empty one. It returns when
 * `onBack` does not close it but asks a question first.
 */
const SwipeBack: FC<SwipeBackProps> = ({ width, height, onBack, children }) => {
  const pages = useRef<ScrollViewInstance>(null);
  const returning = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => (): void => clearTimeout(returning.current), []);

  const leaveWhenAway = ({ nativeEvent }: NativeSyntheticEvent<NativeScrollEvent>): void => {
    if (nativeEvent.contentOffset.x >= width / 2) return;
    onBack();
    clearTimeout(returning.current);
    returning.current = setTimeout(
      () => pages.current?.scrollTo({ x: width, animated: false }),
      STAYED,
    );
  };

  return (
    <ScrollView
      ref={pages}
      horizontal
      pagingEnabled
      overScrollMode="never"
      showsHorizontalScrollIndicator={false}
      contentOffset={{ x: width, y: 0 }}
      onMomentumScrollEnd={leaveWhenAway}
      style={styles.pages}
    >
      <View style={{ width }} />
      <View style={{ width, height }}>
        <DirectionRoot>{children}</DirectionRoot>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  // The swipe goes to the right in every language.
  pages: { flex: 1, ...leftToRight },
});

export { SwipeBack, type SwipeBackProps };
