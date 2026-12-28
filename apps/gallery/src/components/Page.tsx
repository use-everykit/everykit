import { Stack, useRouter } from 'expo-router';
import { type FC, type ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Header, ScrollView, useTheme } from '@everykit/ui';

import { useWindowSize } from './useWindowSize';

interface PageProps {
  readonly title: string;
  /** The first page, which leads nowhere back. */
  readonly isHome?: boolean;
  /** Off for a page whose list scrolls by itself. */
  readonly scrolls?: boolean;
  readonly children: ReactNode;
}

const Page: FC<PageProps> = ({ title, isHome = false, scrolls = true, children }) => {
  const router = useRouter();
  const { colors } = useTheme();
  const { bottom, left, right } = useSafeAreaInsets();
  const size = useWindowSize();

  // Keeps clear of the camera on a phone in landscape. A TV shows the full width.
  const sides = Platform.isTV ? undefined : { paddingLeft: left, paddingRight: right };

  const goBack = (): void => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  return (
    <View style={[styles.page, { backgroundColor: colors.canvas }]}>
      <Stack.Screen options={{ title }} />
      {Platform.OS === 'web' && <title>{title}</title>}
      <Header title={title} {...(!isHome && size !== 'wide' && { onBack: goBack })} />
      {scrolls ? (
        <ScrollView
          role="main"
          automaticallyAdjustKeyboardInsets
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[{ paddingBottom: bottom + 32 }, sides]}
        >
          <View style={[styles.content, size === 'small' && styles.small]}>{children}</View>
        </ScrollView>
      ) : (
        <View style={[styles.rest, sides]}>{children}</View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  page: { flex: 1 },
  rest: { flex: 1 },
  content: {
    width: '100%',
    gap: 32,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  small: { gap: 26, paddingHorizontal: 12 },
});

export { Page };
