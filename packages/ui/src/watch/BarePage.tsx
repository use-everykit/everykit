import { type FC, type ReactNode } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { WatchPage } from './WatchPage';
import { useWatchShape, watchRoom } from './watchShape';

/** For parts that take the whole screen, in place of a `WatchScreen`. */
interface WholeScreenProps {
  /** For a swipe to the right on a page that others lead to. */
  readonly onBack?: (() => void) | undefined;
  /** Whether the screen is round. One that is as wide as it is high counts as round unless set. */
  readonly round?: boolean | undefined;
}

interface BarePageProps {
  readonly onBack: (() => void) | undefined;
  readonly round: boolean | undefined;
  /** Drawn along the edge in place of the scroll mark. */
  readonly edge?: ReactNode;
  readonly style?: StyleProp<ViewStyle>;
  readonly children: ReactNode;
}

/** A page without a title, with everything in the middle. */
const BarePage: FC<BarePageProps> = ({ onBack, round, edge, style, children }) => {
  const shape = useWatchShape(round);

  return (
    <WatchPage
      shape={shape}
      onBack={onBack}
      edge={edge}
      contentStyle={[styles.content, { paddingHorizontal: watchRoom(shape).side }, style]}
    >
      {children}
    </WatchPage>
  );
};

const styles = StyleSheet.create({
  content: { alignItems: 'center', justifyContent: 'center', paddingVertical: 12 },
});

export { BarePage, type BarePageProps, type WholeScreenProps };
