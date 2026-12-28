import { useMemo, useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Button,
  Card,
  createTheme,
  EverykitProvider,
  Group,
  ListItem,
  Slider,
  Stats,
  Swatches,
  Switch,
  Text,
  useTheme,
  type Swatch,
  type Theme,
} from '@everykit/ui';

import { Bullets, Code, Guide, Prose, Section } from '@/components';
import { siteTheme, useScheme } from '@/theme';

type Brand = '#1f3fbf' | '#0f7a5a' | '#b3261e' | '#8a5a00';

const BRANDS: readonly Swatch<Brand>[] = [
  { value: '#1f3fbf', label: 'Blue', color: '#1f3fbf' },
  { value: '#0f7a5a', label: 'Green', color: '#0f7a5a' },
  { value: '#b3261e', label: 'Red', color: '#b3261e' },
  { value: '#8a5a00', label: 'Ochre', color: '#8a5a00' },
];

const COLOR_ROLES: readonly string[] = [
  '`canvas` lies behind everything, and `surface` behind fields, rows and cards.',
  '`ink` is for text, `muted` for text that matters less, and `line` for borders.',
  '`primary` fills the main button. `onPrimary` is the text on it.',
  '`tint` marks what is chosen, with `onTint` on it. `accent` is the second color, with `onAccent`.',
  '`good`, `warn`, `bad` and `note` tell how something went. Each has a `goodTint` and so on for the background.',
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

const Sample: FC = () => {
  const { colors } = useTheme();
  const [isOn, setIsOn] = useState<boolean>(true);
  const [volume, setVolume] = useState<number>(40);

  return (
    <View style={[styles.sample, { backgroundColor: colors.canvas }]}>
      <Stats
        items={[
          { value: '18', label: 'Orders' },
          { value: '€412', label: 'Today' },
        ]}
      />
      <Group>
        <ListItem icon="bell" title="New order" detail="Two rye loaves, pickup at five" />
        <Card>
          <Switch value={isOn} onChange={setIsOn}>
            Ring for each order
          </Switch>
        </Card>
      </Group>
      <Slider label="Volume" value={volume} onChange={setVolume} />
      <Group direction="row" equal>
        <Button variant="secondary">Later</Button>
        <Button icon="check">Accept</Button>
      </Group>
    </View>
  );
};

const ThemeMaker: FC = () => {
  const scheme = useScheme();
  const [brand, setBrand] = useState<Brand>('#1f3fbf');
  const theme = useMemo<Theme>(
    () => createTheme({ brand, ...(siteTheme.fonts && { fonts: siteTheme.fonts }) }),
    [brand],
  );

  return (
    <EverykitProvider theme={theme} scheme={scheme}>
      <View style={styles.maker}>
        <Swatches label="Brand color" options={BRANDS} value={brand} onChange={setBrand} />
        <Text variant="small" color="muted">{`createTheme({ brand: '${brand}' })`}</Text>
        <Sample />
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
        button.
      </Prose>
      <ThemeMaker />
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
        `themes.aubergine`, `themes.harbour`, `themes.moss` and `themes.brick` come with the
        package. This site uses the first one, which is also the default.
      </Prose>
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
  sample: { gap: 20, maxWidth: 520 },
});

export { ThemesScreen as default };
