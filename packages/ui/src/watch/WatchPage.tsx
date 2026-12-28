import { useState, type FC, type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { ALONE, centersRowsOnTv, PlaceContext, ScrollView } from '../base';
import { CrownFocus } from './CrownFocus';
import { isWatch } from './isWatch';
import { markPlace, scrolledShare } from './markPlace';
import { ScrollMark } from './ScrollMark';
import { WatchBackdrop } from './WatchBackdrop';
import { type WatchShape } from './watchShape';

interface WatchPageProps {
  readonly shape: WatchShape;
  /** For a swipe to the right on a watch. */
  readonly onBack?: (() => void) | undefined;
  /** Drawn along the edge in place of the scroll mark. Null leaves the edge empty. */
  readonly edge?: ReactNode;
  readonly contentStyle?: StyleProp<ViewStyle>;
  readonly children: ReactNode;
}

/** A black page that scrolls by touch and by crown, and shows how far along it is. */
const WatchPage: FC<WatchPageProps> = ({ shape, onBack, edge, contentStyle, children }) => {
  const [viewport, setViewport] = useState<number>(0);
  const [content, setContent] = useState<number>(0);
  const [scrolled, setScrolled] = useState<number>(0);
  const mark = markPlace(scrolled, viewport, content);

  return (
    <WatchBackdrop shape={shape} onBack={onBack}>
      <View style={styles.page}>
        <ScrollView
          {...centersRowsOnTv}
          nestedScrollEnabled
          // Keeps the crown on a page that has nothing to scroll. `SwipeBack` would turn with it.
          overScrollMode="always"
          scrollsChildToFocus={false}
          showsVerticalScrollIndicator={false}
          scrollEventThrottle={32}
          onLayout={({ nativeEvent }) => setViewport(nativeEvent.layout.height)}
          onContentSizeChange={(_, height) => setContent(height)}
          onScroll={({ nativeEvent }) =>
            setScrolled(scrolledShare(nativeEvent.contentOffset.y, viewport, content))
          }
          contentContainerStyle={[styles.content, contentStyle]}
        >
          {isWatch && <CrownFocus />}
          <PlaceContext value={ALONE}>{children}</PlaceContext>
        </ScrollView>
        {edge === undefined && mark !== undefined && <ScrollMark place={mark} shape={shape} />}
        {edge}
      </View>
    </WatchBackdrop>
  );
};

const styles = StyleSheet.create({
  page: { flex: 1 },
  content: { flexGrow: 1 },
});

export { WatchPage, type WatchPageProps };
