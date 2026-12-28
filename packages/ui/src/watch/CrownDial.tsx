import { useLayoutEffect, useRef, type FC } from 'react';
import { ScrollView, StyleSheet, View, type ScrollViewInstance } from 'react-native';

import { CrownFocus } from './CrownFocus';
import { isWatch } from './isWatch';

interface CrownDialProps {
  /** Which step it is on, counted from 0. */
  readonly position: number;
  /** The last step. */
  readonly last: number;
  readonly onTurn: (position: number) => void;
}

/** How far a list scrolls for one notch of a crown. */
const STEP: number = 64;

const DotDial: FC<CrownDialProps> = ({ position, last, onTurn }) => {
  const dial = useRef<ScrollViewInstance>(null);
  const turnedTo = useRef<number>(position);

  const scrollToTurned = (): void =>
    dial.current?.scrollTo({ y: turnedTo.current * STEP, animated: false });

  // Before the next turn arrives, or a quick hand would be pulled back to where it was.
  useLayoutEffect(() => {
    if (position === turnedTo.current) return;
    turnedTo.current = position;
    scrollToTurned();
  }, [position]);

  const follow = (offset: number): void => {
    const next = Math.min(last, Math.max(0, Math.round(offset / STEP)));
    if (next === turnedTo.current) return;
    turnedTo.current = next;
    onTurn(next);
  };

  return (
    <View aria-hidden style={styles.dot}>
      <ScrollView
        ref={dial}
        // Keeps the crown at both ends, where the page around it would turn instead.
        overScrollMode="always"
        // `CrownFocus` is at the top, so taking the focus would set the value to its lowest.
        scrollsChildToFocus={false}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        // Before it has its length it cannot scroll, so `contentOffset` comes too early at times.
        onContentSizeChange={scrollToTurned}
        onScroll={({ nativeEvent }) => follow(nativeEvent.contentOffset.y)}
      >
        <CrownFocus />
        <View style={{ height: last * STEP + 1 }} />
      </ScrollView>
    </View>
  );
};

/**
 * Turns a value with the crown in place of the page.
 *
 * The crown can only scroll, so this is a list with nothing in it that is as long as the scale.
 */
const CrownDial: FC<CrownDialProps> = (props) => (isWatch ? <DotDial {...props} /> : null);

const styles = StyleSheet.create({
  // With `pointerEvents` set to none it would get no turns either.
  dot: { position: 'absolute', width: 1, height: 1, overflow: 'hidden' },
});

export { CrownDial, type CrownDialProps };
