import { useRouter } from 'expo-router';
import { type FC } from 'react';
import { View } from 'react-native';

import {
  Group,
  isWatch,
  ListItem,
  Segments,
  Swatches,
  Text,
  verbatim,
  type MonthNames,
  type Numerals,
  type Option,
} from '@everykit/ui';

import { GALLERY_PAGES, Page, Section, useWindowSize } from '@/components';
import {
  changeLanguage,
  changeMonthNames,
  changeNumerals,
  homeText,
  useLanguage,
  useMonthNames,
  useNumerals,
  useText,
  type Language,
} from '@/i18n';
import { colorOf, THEME_NAMES, useLook, type SchemeChoice, type ThemeChoice } from '@/theme';
import { WatchHome } from '@/watch';

const SCHEMES: readonly SchemeChoice[] = ['system', 'light', 'dark'];

const THEMES: readonly ThemeChoice[] = [...THEME_NAMES, 'custom'];

const LANGUAGES: readonly Option<Language>[] = [
  { value: 'en', label: 'English' },
  { value: 'ar', label: 'العربية' },
];

const NUMERALS: readonly Option<Numerals>[] = [
  { value: 'arab', label: '١٢٣' },
  { value: 'latn', label: verbatim('123') },
];

/** January, as it is called in each of them. */
const MONTH_NAMES: readonly Option<MonthNames>[] = [
  { value: 'levant', label: 'كانون الثاني' },
  { value: 'gulf', label: 'يناير' },
  { value: 'maghreb', label: 'جانفي' },
];

const ArabicChoices: FC = () => {
  const text = useText(homeText);

  return (
    <>
      <Section title={text.numerals}>
        <Segments
          label={text.numerals}
          options={NUMERALS}
          value={useNumerals()}
          onChange={changeNumerals}
        />
      </Section>
      <Section title={text.monthNames}>
        <Segments
          label={text.monthNames}
          options={MONTH_NAMES}
          value={useMonthNames()}
          onChange={changeMonthNames}
        />
      </Section>
    </>
  );
};

const PhoneHome: FC = () => {
  const router = useRouter();
  const text = useText(homeText);
  const language = useLanguage();
  const hasSidePages = useWindowSize() === 'wide';
  const { themeChoice, scheme, setThemeChoice, setScheme } = useLook();

  return (
    <Page isHome title={hasSidePages ? text.look : 'Everykit'}>
      {!hasSidePages && (
        <Group>
          {GALLERY_PAGES.map(({ icon, name }) => (
            <ListItem
              key={name}
              icon={icon}
              title={text.pages[name]}
              onPress={() => router.push(`/${name}`)}
            />
          ))}
        </Group>
      )}
      <Section title={text.language}>
        <Segments
          label={text.language}
          options={LANGUAGES}
          value={language}
          onChange={changeLanguage}
        />
      </Section>
      {language === 'ar' && <ArabicChoices />}
      <Section title={text.brightness}>
        <Segments
          label={text.brightness}
          options={SCHEMES.map((value) => ({ value, label: text.schemes[value] }))}
          value={scheme}
          onChange={setScheme}
        />
      </Section>
      <Section title={text.theme}>
        <Swatches
          label={text.theme}
          options={THEMES.map((value) => ({
            value,
            label: text.themes[value],
            color: colorOf(value),
          }))}
          value={themeChoice}
          onChange={setThemeChoice}
        />
        <View>
          <Text weight="semibold">{text.themes[themeChoice]}</Text>
          {themeChoice === 'custom' && (
            <Text variant="small" color="muted">
              {text.customDetail}
            </Text>
          )}
        </View>
      </Section>
    </Page>
  );
};

const HomeScreen: FC = () => (isWatch ? <WatchHome /> : <PhoneHome />);

export { HomeScreen as default };
