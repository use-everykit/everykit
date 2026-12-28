import { BricolageGrotesque_400Regular } from '@expo-google-fonts/bricolage-grotesque/400Regular';
import { BricolageGrotesque_600SemiBold } from '@expo-google-fonts/bricolage-grotesque/600SemiBold';
import { Cairo_400Regular } from '@expo-google-fonts/cairo/400Regular';
import { Cairo_600SemiBold } from '@expo-google-fonts/cairo/600SemiBold';
import { useFonts } from 'expo-font';
import { Slot, Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, type FC } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { arabicLabels, EverykitProvider, isWatch, useTheme } from '@everykit/ui';

import { SidePages, useWindowSize } from '@/components';
import { LanguageProvider, useLanguage, useMonthNames, useNumerals } from '@/i18n';
import { LookProvider, useLook } from '@/theme';

void SplashScreen.preventAutoHideAsync();

const Screens: FC = () => {
  const { colors, scheme } = useTheme();
  const hasSidePages = useWindowSize() === 'wide';

  return (
    <View style={[styles.screens, { backgroundColor: colors.canvas }]}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      {hasSidePages && <SidePages />}
      <View style={styles.open}>
        {/* Beside the list no page has a back button, so old pages need not be kept. */}
        {hasSidePages ? (
          <Slot />
        ) : (
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: isWatch ? '#000' : colors.canvas },
            }}
          />
        )}
      </View>
    </View>
  );
};

const ThemedScreens: FC = () => {
  const { theme, scheme } = useLook();
  const isArabic = useLanguage() === 'ar';
  const numerals = useNumerals();
  const monthNames = useMonthNames();

  return (
    <EverykitProvider
      theme={theme}
      scheme={isWatch ? 'dark' : scheme}
      direction={isArabic ? 'rtl' : 'ltr'}
      {...(isArabic
        ? { locale: 'ar', numerals, monthNames, labels: arabicLabels }
        : { locale: 'en-GB' })}
    >
      <Screens />
    </EverykitProvider>
  );
};

const RootLayout: FC = () => {
  const [areFontsLoaded, fontError] = useFonts({
    BricolageGrotesque_400Regular,
    BricolageGrotesque_600SemiBold,
    Cairo_400Regular,
    Cairo_600SemiBold,
  });
  const isReady = areFontsLoaded || fontError !== null;

  useEffect(() => {
    if (isReady) void SplashScreen.hideAsync();
  }, [isReady]);

  // The web shows the page at once, in the font of the device until its own arrives.
  if (!isReady && Platform.OS !== 'web') return null;

  return (
    <LanguageProvider>
      <LookProvider>
        <ThemedScreens />
      </LookProvider>
    </LanguageProvider>
  );
};

const styles = StyleSheet.create({
  screens: { flex: 1, flexDirection: 'row' },
  open: { flex: 1 },
});

export { RootLayout as default };
