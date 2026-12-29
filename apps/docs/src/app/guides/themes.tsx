import { useMemo, useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { createTheme, EverykitProvider, Swatches, Text, themes, type Theme } from '@everykit/ui';

import { Bullets, Code, Guide, Prose, Section } from '@/components';
import { siteTheme, THEME_CHOICES, useScheme } from '@/theme';
import { HexField, ThemeCards, ThemeSample } from '@/themeMaker';

const COLOR_ROLES: readonly string[] = [
  '`canvas` lies behind everything, and `surface` behind fields, rows and cards.',
  '`ink` is for text, `muted` for text that matters less, and `line` for borders.',
  '`primary` fills the main button and the chosen tab or chip. `onPrimary` is the text on it.',
  '`tint` fills quiet buttons and the chosen row of a list, with `onTint` on it. `accent` is the second color, with `onAccent`.',
  '`good`, `warn`, `bad` and `note` tell how something went. Each has a `goodTint` and so on for the background, and `onBad` is the text on a button that deletes.',
  '`scrim` dims the page behind dialogs, sheets and the menu of a long press, such as `rgba(0, 0, 0, 0.5)`.',
  '`hover` is drawn over a button that is under the mouse. Keep it faint, such as `rgba(128, 128, 128, 0.1)`, as it covers the text too.',
];

const CREATE = `
import { createTheme, EverykitProvider } from '@everykit/ui';

const theme = createTheme({
  brand: '#1f3fbf',
  accent: '#ffd66b',
  corners: { outer: 10, joined: 2 },
});

<EverykitProvider theme={theme} scheme="system">
  <App />
</EverykitProvider>;
`;

const CHANGE = `
import { createTheme, extendTheme, themes } from '@everykit/ui';

// A finished theme with two colors of your own
const shop = extendTheme(themes.cobalt, {
  light: { primary: '#0a58ff', canvas: '#fafcff' },
  dark: { primary: '#7fb0ff' },
});

// The same works for a theme from your brand color
const bakery = createTheme({
  brand: '#1f3fbf',
  light: { good: '#0b6b3a', goodTint: '#d9f5e3' },
  dark: { canvas: '#000000', scrim: 'rgba(0, 0, 0, 0.7)' },
});
`;

const READ = `
import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text, useTheme } from '@everykit/ui';

const Badge: FC<BadgeProps> = ({ children }) => {
  const { colors, corners } = useTheme();

  return (
    <View
      style={[styles.badge, { backgroundColor: colors.tint, borderRadius: corners.outer }]}
    >
      <Text color="onTint">{children}</Text>
    </View>
  );
};
`;

/** The main colors of the finished themes to try, or any other. */
const BrandPicker: FC = () => {
  const scheme = useScheme();
  const [brand, setBrand] = useState<string>(themes.cobalt.light.primary);
  const theme = useMemo<Theme>(
    () => createTheme({ brand, ...(siteTheme.fonts && { fonts: siteTheme.fonts }) }),
    [brand],
  );

  const chosen = THEME_CHOICES.find(({ color }) => color === brand)?.value;

  return (
    <EverykitProvider theme={theme} scheme={scheme}>
      <View style={styles.maker}>
        <Swatches
          label="Brand color"
          options={THEME_CHOICES}
          value={chosen}
          onChange={(name) => setBrand(themes[name].light.primary)}
        />
        <HexField value={brand} onChange={setBrand} />
        <Text variant="small" color="muted">{`createTheme({ brand: '${brand}' })`}</Text>
        <ThemeSample />
      </View>
    </EverykitProvider>
  );
};

const ThemesScreen: FC = () => (
  <Guide path="/guides/themes">
    <Section title="One color to start from">
      <Prose>
        [createTheme](/helpers/create-theme) works out all light and dark colors from `brand`. It
        moves each color until the text on it is easy to read, so a pale brand color gives a darker
        button. Pick one, or type the color of your brand.
      </Prose>
      <BrandPicker />
    </Section>
    <Section title="Make a theme">
      <Code title="theme.tsx">{CREATE}</Code>
      <Bullets
        items={[
          '`accent` is a second color. Without it, one is worked out from the brand color.',
          '`corners.outer` rounds the outside of a component, and `corners.joined` the side where two of them meet.',
          '`fonts` takes the names of loaded font families. See [Fonts](/guides/fonts).',
          'Create the theme outside of your components, so that it is made only once.',
        ]}
      />
    </Section>
    <Section title="Finished themes">
      <Prose>
        `themes` has 21 of them, each with light and dark colors. Pass one to the provider, such as
        `themes.cobalt`. This site uses `aubergine`, which is also the default.
      </Prose>
      <ThemeCards />
      <Bullets
        items={[
          '`mono` is black and white, in both modes.',
          '`mono` and `midnight` have a black page in dark mode, which saves power on an OLED screen.',
          '`sand` has a warm page instead of a white one.',
        ]}
      />
    </Section>
    <Section title="Change any color">
      <Prose>
        `light` and `dark` take any of the colors below. What you leave out stays as it is.
        [extendTheme](/helpers/extend-theme) changes a finished theme, and `createTheme` takes the
        same two options.
      </Prose>
      <Code title="theme.ts">{CHANGE}</Code>
      <Bullets
        items={[
          'When you change `primary`, `accent`, `tint` or `bad` and the text on it gets hard to read, the text changes too. If you pass the text color yourself, it stays.',
          'Other pairs are up to you, such as `ink` on `canvas` or `good` on `goodTint`. Check them with [contrast](/helpers/contrast).',
          'Use hex colors where you can. Names, `rgb()` and CSS variables work too, but their contrast cannot be checked.',
          'The [theme maker](/guides/theme-maker) shows your changes as you make them and writes the code.',
        ]}
      />
    </Section>
    <Section title="Dark mode">
      <Prose>
        Every theme has light and dark colors. `scheme=&quot;system&quot;` follows the device and
        changes along with it. Pass `light` or `dark` to let people choose in your settings.
      </Prose>
    </Section>
    <Section title="What the colors are for">
      <Bullets items={COLOR_ROLES} />
    </Section>
    <Section title="Use the theme in your own components">
      <Prose>
        [useTheme](/hooks/use-theme) returns the current colors, corners and fonts. The `color` prop
        of [Text](/base/text) and [Icon](/base/icon) takes the name of a color.
      </Prose>
      <Code title="Badge.tsx">{READ}</Code>
    </Section>
  </Guide>
);

const styles = StyleSheet.create({
  maker: { gap: 16 },
});

export { ThemesScreen as default };
