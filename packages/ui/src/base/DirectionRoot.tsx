import { type FC, type ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { useIsRtl } from '../theme';

interface DirectionRootProps {
  readonly children: ReactNode;
}

/** Turns a whole page around. Modals need one of their own, as they are not inside the page. */
const DirectionRoot: FC<DirectionRootProps> = ({ children }) => {
  const direction = useIsRtl() ? 'rtl' : 'ltr';

  return Platform.OS === 'web' ? (
    // Start and end styles follow the direction of the parent views, not of the page.
    <View {...{ dir: direction }} style={styles.none}>
      {children}
    </View>
  ) : (
    <View style={[styles.fill, { direction }]}>{children}</View>
  );
};

const styles = StyleSheet.create({
  none: { display: 'contents' },
  fill: { flex: 1 },
});

export { DirectionRoot };
