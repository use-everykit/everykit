import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { arabicLabels, EverykitProvider, FocusArea, useTheme } from '@everykit/ui';

import Buttons from '@/app/buttons';
import Capture from '@/app/capture';
import Charts from '@/app/charts';
import Choices from '@/app/choices';
import Content from '@/app/content';
import Dates from '@/app/dates';
import Fields from '@/app/fields';
import Guides from '@/app/guides';
import Headers from '@/app/headers';
import Health from '@/app/health';
import Icons from '@/app/icons';
import Home from '@/app/index';
import Media from '@/app/media';
import Messages from '@/app/messages';
import Money from '@/app/money';
import Navigation from '@/app/navigation';
import Overlays from '@/app/overlays';
import People from '@/app/people';
import Pickers from '@/app/pickers';
import Problems from '@/app/problems';
import Schedule from '@/app/schedule';
import Sports from '@/app/sports';
import Tables from '@/app/tables';
import Travel from '@/app/travel';
import Watch from '@/app/watch/index';
import Weather from '@/app/weather';
import Work from '@/app/work';
import { SidePages, useWindowSize } from '@/components';
import { LanguageProvider, useLanguage, useMonthNames, useNumerals } from '@/i18n';
import { LookProvider, useLook } from '@/theme';

import { OpenPage, RouteProvider } from './router';

const PAGES: Readonly<Record<string, FC>> = {
  '/': Home,
  '/buttons': Buttons,
  '/overlays': Overlays,
  '/navigation': Navigation,
  '/headers': Headers,
  '/fields': Fields,
  '/money': Money,
  '/choices': Choices,
  '/pickers': Pickers,
  '/content': Content,
  '/people': People,
  '/tables': Tables,
  '/charts': Charts,
  '/dates': Dates,
  '/schedule': Schedule,
  '/messages': Messages,
  '/problems': Problems,
  '/media': Media,
  '/travel': Travel,
  '/weather': Weather,
  '/health': Health,
  '/sports': Sports,
  '/work': Work,
  '/capture': Capture,
  '/guides': Guides,
  '/icons': Icons,
  '/watch': Watch,
};

const FONTS = {
  en: { regular: 'BricolageGrotesque-Regular', semibold: 'BricolageGrotesque-SemiBold' },
  ar: { regular: 'Cairo-Regular', semibold: 'Cairo-SemiBold', minLineHeight: 1.6 },
} as const;

const Screens: FC = () => {
  const { colors } = useTheme();
  const hasSidePages = useWindowSize() === 'wide';

  return (
    <View style={[styles.screens, { backgroundColor: colors.canvas }]}>
      {hasSidePages && <SidePages />}
      <OpenPage>
        {(path) => {
          const Page = PAGES[path] ?? Home;
          return (
            <FocusArea key={path} style={styles.open}>
              <Page />
            </FocusArea>
          );
        }}
      </OpenPage>
    </View>
  );
};

const Themed: FC = () => {
  const { theme, scheme } = useLook();
  const language = useLanguage();
  const numerals = useNumerals();
  const monthNames = useMonthNames();
  const isArabic = language === 'ar';

  return (
    <EverykitProvider
      theme={{ ...theme, fonts: FONTS[language] }}
      scheme={scheme}
      direction={isArabic ? 'rtl' : 'ltr'}
      {...(isArabic
        ? { locale: 'ar', numerals, monthNames, labels: arabicLabels }
        : { locale: 'en-GB' })}
    >
      <Screens />
    </EverykitProvider>
  );
};

const App: FC = () => (
  <SafeAreaProvider>
    <RouteProvider>
      <LanguageProvider>
        <LookProvider>
          <Themed />
        </LookProvider>
      </LanguageProvider>
    </RouteProvider>
  </SafeAreaProvider>
);

const styles = StyleSheet.create({
  screens: { flex: 1, flexDirection: 'row' },
  open: { flex: 1 },
});

export { App };
