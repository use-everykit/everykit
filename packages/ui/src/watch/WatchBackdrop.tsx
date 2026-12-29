import { useContext, type FC, type ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { DirectionRoot } from '../base';
import { OnBlack } from '../theme';
import { CoveredContext } from './covered';
import { isWatch } from './isWatch';
import { SwipeBack } from './SwipeBack';
import { type WatchShape } from './watchShape';

interface WatchBackdropProps {
  readonly shape: WatchShape;
  /** For a swipe to the right on a watch. */
  readonly onBack?: (() => void) | undefined;
  readonly children: ReactNode;
}

/** Black, with the dark colors for what is on it. */
const WatchBackdrop: FC<WatchBackdropProps> = ({ shape, onBack, children }) => {
  const isCovered = useContext(CoveredContext)?.isCovered ?? false;

  return (
    <OnBlack>
      <View aria-hidden={isCovered} style={[styles.black, isCovered && styles.covered]}>
        {isWatch && onBack !== undefined ? (
          <SwipeBack width={shape.width} height={shape.height} onBack={onBack}>
            {children}
          </SwipeBack>
        ) : Platform.OS === 'web' ? (
          // Rings and hover colors come from here, not from the light page around it.
          <DirectionRoot>{children}</DirectionRoot>
        ) : (
          children
        )}
      </View>
    </OnBlack>
  );
};

const styles = StyleSheet.create({
  black: { flex: 1, backgroundColor: '#000' },
  // A clear view cannot have the focus of a remote. A browser would still give it one.
  covered: Platform.OS === 'web' ? { display: 'none' } : { opacity: 0 },
});

export { WatchBackdrop, type WatchBackdropProps };
