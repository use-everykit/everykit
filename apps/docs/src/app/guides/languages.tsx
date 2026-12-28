import { Cairo_400Regular } from '@expo-google-fonts/cairo/400Regular';
import { Cairo_600SemiBold } from '@expo-google-fonts/cairo/600SemiBold';
import { useFonts } from 'expo-font';
import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  arabicLabels,
  Calendar,
  EverykitProvider,
  ListItem,
  Segments,
  Stepper,
  useTheme,
  type Theme,
} from '@everykit/ui';

import { Bullets, Code, Guide, Prose, Section } from '@/components';
import { siteTheme, useScheme } from '@/theme';

type Language = 'en' | 'ar';

interface SampleTexts {
  readonly room: string;
  readonly guests: string;
  readonly view: string;
}

const TEXTS: Readonly<Record<Language, SampleTexts>> = {
  en: { room: 'Double room', guests: 'Guests', view: 'With a view of the harbor' },
  ar: { room: 'غرفة مزدوجة', guests: 'الضيوف', view: 'بإطلالة على الميناء' },
};

const arabicTheme: Theme = {
  ...siteTheme,
  fonts: { regular: 'Cairo_400Regular', semibold: 'Cairo_600SemiBold', minLineHeight: 1.6 },
};

const ARABIC = `
import { arabicLabels, EverykitProvider } from '@everykit/ui';

<EverykitProvider
  locale="ar"
  direction="rtl"
  labels={arabicLabels}
  numerals="arab"
  monthNames="levant"
>
  <App />
</EverykitProvider>;
`;

const LABELS = `
<EverykitProvider locale="de" labels={{ cancel: 'Abbrechen', close: 'Schließen' }}>
  <App />
</EverykitProvider>
`;

const FORMATS = `
import { dateFormatter, numberFormatter, useLocale } from '@everykit/ui';

const locale = useLocale();
const weight = numberFormatter(locale, { style: 'unit', unit: 'kilogram' }).format(12.5);
const day = dateFormatter(locale, { weekday: 'long', day: 'numeric' }).format(date);
`;

const Booking: FC<SampleTexts> = ({ room, guests, view }) => {
  const [day, setDay] = useState<string>('2027-03-18');
  const [count, setCount] = useState<number>(2);

  return (
    <View style={styles.booking}>
      <ListItem icon="bed" title={room} detail={view} />
      <Stepper label={guests} value={count} min={1} max={4} onChange={setCount} />
      <Calendar value={day} today="2027-03-12" onChange={setDay} />
    </View>
  );
};

const LanguageSwitch: FC = () => {
  const { colors, corners } = useTheme();
  const scheme = useScheme();
  const [language, setLanguage] = useState<Language>('ar');
  useFonts({ Cairo_400Regular, Cairo_600SemiBold });
  const isArabic = language === 'ar';

  return (
    <View style={styles.sample}>
      <Segments
        label="Language of the example"
        options={[
          { value: 'ar', label: 'العربية' },
          { value: 'en', label: 'English' },
        ]}
        value={language}
        onChange={setLanguage}
      />
      <View style={[styles.frame, { borderColor: colors.tint, borderRadius: corners.outer + 4 }]}>
        <EverykitProvider
          theme={isArabic ? arabicTheme : siteTheme}
          scheme={scheme}
          locale={language}
          direction={isArabic ? 'rtl' : 'ltr'}
          {...(isArabic && { labels: arabicLabels, numerals: 'arab', monthNames: 'levant' })}
        >
          <Booking {...TEXTS[language]} />
        </EverykitProvider>
      </View>
    </View>
  );
};

const LanguagesScreen: FC = () => (
  <Guide path="/guides/languages">
    <Section title="Arabic is included">
      <LanguageSwitch />
      <Code title="app/_layout.tsx">{ARABIC}</Code>
      <Bullets
        items={[
          '`direction` is `ltr` or `rtl` and can change while the app runs. Left out, it follows `I18nManager` on phones and the `dir` of the page on the web. It does not follow `locale`.',
          '`numerals` is `arab` for ١٢٣ or `latn` for 123, in labels, dates, prices, charts and keypads.',
          '`monthNames` is `levant` (كانون الثاني), `gulf` (يناير) or `maghreb` (جانفي).',
          'The locale decides on numerals and month names when they are left out.',
        ]}
      />
    </Section>
    <Section title="Other languages">
      <Prose>
        `locale` is enough for dates, numbers and money. For the words that components say on their
        own, such as &quot;Close&quot; or &quot;3 of 5&quot;, pass `labels`. What you leave out
        stays in English.
      </Prose>
      <Code title="app/_layout.tsx">{LABELS}</Code>
      <Prose>
        The type `Labels` lists all of them, and [useLabels](/hooks/use-labels) reads them in your
        own components.
      </Prose>
    </Section>
    <Section title="What turns around">
      <Prose>
        Charts over time, progress bars and sliders start at the right in Arabic. Media players,
        keypads, maps, floor plans, code and gauges stay as they are. Put
        [LeftToRight](/base/left-to-right) around parts of your own that should not turn either.
      </Prose>
    </Section>
    <Section title="Numbers that people type">
      <Prose>
        Fields read both kinds of digits and give your app 0 to 9. Card numbers, bank accounts,
        phone numbers and one-time codes always show 0 to 9 and run from left to right.
      </Prose>
    </Section>
    <Section title="Your own text">
      <Code title="Weight.tsx">{FORMATS}</Code>
      <Bullets
        items={[
          '[numberFormatter](/helpers/number-formatter) and [dateFormatter](/helpers/date-formatter) take the options of `Intl`. Use them in its place, as `Intl` ignores the choice of digits on iOS.',
          '[useNumber](/hooks/use-number) returns a function that writes a number.',
          '[isolate](/helpers/isolate) keeps a name or an amount in order inside a sentence that runs the other way.',
          '[verbatim](/helpers/verbatim) does the same for a code or a phone number.',
        ]}
      />
    </Section>
  </Guide>
);

const styles = StyleSheet.create({
  sample: { gap: 16, maxWidth: 480 },
  frame: { borderWidth: 2, padding: 16 },
  booking: { gap: 16 },
});

export { LanguagesScreen as default };
