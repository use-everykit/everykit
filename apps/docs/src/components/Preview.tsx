import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@everykit/ui';

interface PreviewProps {
  readonly children: ReactNode;
}

const Preview: FC<PreviewProps> = ({ children }) => {
  const { colors, corners } = useTheme();

  return (
    <View
      role="region"
      aria-label="Example"
      style={[styles.frame, { borderColor: colors.tint, borderRadius: corners.outer + 4 }]}
    >
      <View style={styles.content}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  frame: { alignItems: 'center', borderWidth: 2, paddingHorizontal: 16, paddingVertical: 28 },
  content: { width: '100%', maxWidth: 560 },
});

export { Preview };
