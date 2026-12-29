import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Button,
  ColorMixer,
  EverykitProvider,
  extendTheme,
  Segments,
  Select,
  Swatches,
  Text,
  themes,
  type ColorName,
  type Option,
  type Scheme,
  type ThemeName,
} from '@everykit/ui';

import { Code } from '@/components';
import { siteTheme, THEME_CHOICES } from '@/theme';

import { COLOR_ROLES } from './colorRoles';
import { HexField } from './HexField';
import { ThemeSample } from './ThemeSample';
import { writeTheme, type ColorChanges } from './writeTheme';

const NOTHING: ColorChanges = { light: {}, dark: {} };

const SCHEMES: readonly Option<Scheme>[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

/** Starts from a finished theme, changes any color and writes the code. */
const ThemeMaker: FC = () => {
  const [name, setName] = useState<ThemeName>('cobalt');
  const [scheme, setScheme] = useState<Scheme>('light');
  const [colorName, setColorName] = useState<ColorName>('primary');
  const [changes, setChanges] = useState<ColorChanges>(NOTHING);

  const theme = extendTheme(themes[name], {
    ...changes,
    ...(siteTheme.fonts && { fonts: siteTheme.fonts }),
  });
  const colors = theme[scheme];
  const against = COLOR_ROLES.find(({ value }) => value === colorName)?.against ?? 'canvas';
  const isChanged = changes[scheme][colorName] !== undefined;

  const change = (color: string): void =>
    setChanges({ ...changes, [scheme]: { ...changes[scheme], [colorName]: color } });

  const reset = (): void => {
    const { [colorName]: _removed, ...rest } = changes[scheme];
    setChanges({ ...changes, [scheme]: rest });
  };

  return (
    <View style={styles.maker}>
      <View style={styles.field}>
        <Text variant="label" weight="semibold">
          Start from {name}
        </Text>
        <Swatches label="Theme" options={THEME_CHOICES} value={name} onChange={setName} />
      </View>
      <Segments label="Mode" options={SCHEMES} value={scheme} onChange={setScheme} />
      <Select label="Color" options={COLOR_ROLES} value={colorName} onChange={setColorName} />
      <ColorMixer
        key={`${name} ${scheme} ${colorName}`}
        value={colors[colorName]}
        against={colors[against]}
        sample={`${colorName} with ${against}`}
        onChange={change}
      />
      <HexField value={colors[colorName]} onChange={change} />
      <Button variant="secondary" icon="undo" disabled={!isChanged} onPress={reset}>
        {`Back to the ${colorName} of ${name}`}
      </Button>
      <EverykitProvider theme={theme} scheme={scheme}>
        <ThemeSample />
      </EverykitProvider>
      <Code title="theme.ts">{writeTheme(name, changes)}</Code>
    </View>
  );
};

const styles = StyleSheet.create({
  maker: { gap: 20 },
  field: { gap: 10 },
});

export { ThemeMaker };
