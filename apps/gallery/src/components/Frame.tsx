import { type FC, type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaInsetsContext, type EdgeInsets } from 'react-native-safe-area-context';

import { useTheme } from '@everykit/ui';

interface FrameProps {
  readonly children: ReactNode;
  readonly style?: StyleProp<ViewStyle>;
}

const NO_INSETS: EdgeInsets = { top: 0, right: 0, bottom: 0, left: 0 };

/** A small screen on the page, for parts that sit at the edge of a real one. */
const Frame: FC<FrameProps> = ({ children, style }) => {
  const { colors } = useTheme();

  return (
    <SafeAreaInsetsContext value={NO_INSETS}>
      <View style={[styles.frame, { borderColor: colors.line }, style]}>{children}</View>
    </SafeAreaInsetsContext>
  );
};

const styles = StyleSheet.create({
  frame: { borderWidth: 1.5, borderRadius: 26, overflow: 'hidden' },
});

export { Frame };
