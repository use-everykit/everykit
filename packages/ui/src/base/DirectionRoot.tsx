import { type FC, type ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { useIsRtl, useTheme } from '../theme';
import { pointerColors } from './pointerCss';

interface DirectionRootProps {
  readonly children: ReactNode;
}

/** Turns a whole page around, and tells the style sheet its colors. Modals need one of their own, as they are not inside the page. */
const DirectionRoot: FC<DirectionRootProps> = ({ children }) => {
  const { colors } = useTheme();
  const direction = useIsRtl() ? 'rtl' : 'ltr';

  return Platform.OS === 'web' ? (
    // Start and end styles follow the direction of the parent views, not of the page.
    <View {...{ dir: direction }} style={{ display: 'contents', ...pointerColors(colors) }}>
      {children}
    </View>
  ) : (
    <View style={[styles.fill, { direction }]}>{children}</View>
  );
};

const styles = StyleSheet.create({
  fill: { flex: 1 },
});

export { DirectionRoot };
