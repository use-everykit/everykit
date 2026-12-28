import { type FC } from 'react';

import { Bullets, Code, Guide, Prose, Section } from '@/components';

const LOAD = `
import { BricolageGrotesque_400Regular } from '@expo-google-fonts/bricolage-grotesque/400Regular';
import { BricolageGrotesque_600SemiBold } from '@expo-google-fonts/bricolage-grotesque/600SemiBold';
import { useFonts } from 'expo-font';
import { Slot } from 'expo-router';
import { type FC } from 'react';

import { createTheme, EverykitProvider } from '@everykit/ui';

const theme = createTheme({
  brand: '#4a1942',
  fonts: { regular: 'BricolageGrotesque_400Regular', semibold: 'BricolageGrotesque_600SemiBold' },
});

const RootLayout: FC = () => {
  const [isLoaded] = useFonts({ BricolageGrotesque_400Regular, BricolageGrotesque_600SemiBold });
  if (!isLoaded) return null;

  return (
    <EverykitProvider theme={theme}>
      <Slot />
    </EverykitProvider>
  );
};
`;

const LANGUAGES = `
const themes = {
  en: createTheme({
    brand: '#4a1942',
    fonts: { regular: 'BricolageGrotesque_400Regular', semibold: 'BricolageGrotesque_600SemiBold' },
  }),
  ar: createTheme({
    brand: '#4a1942',
    fonts: { regular: 'Cairo_400Regular', semibold: 'Cairo_600SemiBold', minLineHeight: 1.6 },
  }),
};

<EverykitProvider theme={themes[language]} locale={language}>
  <App />
</EverykitProvider>;
`;

const FontsScreen: FC = () => (
  <Guide path="/guides/fonts">
    <Section title="Use your own font">
      <Prose>
        Everykit uses two weights, regular and semibold. Load both with `expo-font` and pass their
        names to `createTheme`. Without `fonts` it uses the font of the system.
      </Prose>
      <Code title="app/_layout.tsx">{LOAD}</Code>
      <Prose>
        Take `useFonts` from `expo-font` and not from the package of the font. On static web pages
        only the first one puts the font into the page, so the text does not change its look after
        it loads.
      </Prose>
    </Section>
    <Section title="A font for each language">
      <Prose>
        Few fonts have the letters of every language. Make one theme for each and pass the one you
        need.
      </Prose>
      <Code title="theme.tsx">{LANGUAGES}</Code>
      <Prose>
        `minLineHeight` is a multiple of the text size. It keeps marks above and below tall letters
        from being cut. Arabic text gets 1.5 without it.
      </Prose>
    </Section>
    <Section title="Sizes">
      <Prose>
        [Text](/base/text) has six variants: `display`, `title`, `heading`, `body`, `label` and
        `small`.
      </Prose>
      <Bullets
        items={[
          'All of them follow the text size that people set on their phone.',
          '`display` stops growing at 1.45 times its size and `title` at 1.55 times, as long words would not fit on a line otherwise.',
          'Icons grow half as fast as the text beside them.',
          '[TextSizePicker](/choices/text-size-picker) lets people choose a size inside your app.',
        ]}
      />
    </Section>
    <Section title="On the Mac and Apple TV">
      <Prose>
        There is no Expo for React Native macOS, so add the font files to the Xcode project and list
        them in its Info.plist. The names you pass to `createTheme` stay the same.
      </Prose>
    </Section>
  </Guide>
);

export { FontsScreen as default };
