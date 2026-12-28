import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { EverykitProvider, themes, useTheme } from '@everykit/ui';

import { siteTheme, useScheme } from '@/theme';

interface PreviewProps {
  readonly name: string;
  readonly children: ReactNode;
}

/** These work out a contrast from the colors of the theme, which variables do not tell them. */
const MEASURE_COLORS: ReadonlySet<string> = new Set<string>(['Swatches']);

const Preview: FC<PreviewProps> = ({ name, children }) => {
  const { colors, corners } = useTheme();
  const scheme = useScheme();

  return (
    <View
      role="region"
      aria-label="Example"
      style={[styles.frame, { borderColor: colors.tint, borderRadius: corners.outer + 4 }]}
    >
      <View style={styles.content}>
        {MEASURE_COLORS.has(name) ? (
          <EverykitProvider theme={{ ...themes.aubergine, fonts: siteTheme.fonts }} scheme={scheme}>
            {children}
          </EverykitProvider>
        ) : (
          children
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  frame: { alignItems: 'center', borderWidth: 2, paddingHorizontal: 16, paddingVertical: 28 },
  content: { width: '100%', maxWidth: 560 },
});

export { Preview };
