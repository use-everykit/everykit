import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { EverykitProvider, Switch, Text, themes, useTheme } from '@everykit/ui';

const SaleTag: FC = () => {
  const { colors, corners, scheme } = useTheme();

  return (
    <View style={[styles.tag, { backgroundColor: colors.accent, borderRadius: corners.outer }]}>
      <Text variant="title" color="onAccent">
        20% off tents
      </Text>
      <Text color="onAccent">{scheme === 'dark' ? 'Until midnight' : 'Until Sunday'}</Text>
    </View>
  );
};

const UseThemeExample: FC = () => {
  const [isDark, setIsDark] = useState<boolean>(false);

  return (
    <View style={styles.example}>
      <EverykitProvider theme={themes.moss} scheme={isDark ? 'dark' : 'light'}>
        <SaleTag />
      </EverykitProvider>
      <Switch value={isDark} onChange={setIsDark}>
        Dark colors
      </Switch>
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 12 },
  tag: { padding: 20, gap: 4 },
});

export { UseThemeExample };
