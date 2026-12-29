import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Button,
  Card,
  EverykitProvider,
  extendTheme,
  Group,
  Segments,
  Text,
  themes,
  type Option,
  type Theme,
} from '@everykit/ui';

type Look = 'cobalt' | 'lemon' | 'square';

const LOOKS: readonly Option<Look>[] = [
  { value: 'cobalt', label: 'Cobalt' },
  { value: 'lemon', label: 'Lemon' },
  { value: 'square', label: 'Square' },
];

const THEMES: Readonly<Record<Look, Theme>> = {
  cobalt: themes.cobalt,
  // The text on it turns dark by itself.
  lemon: extendTheme(themes.cobalt, {
    light: { primary: '#ffd400', surface: '#fff8d6' },
    dark: { primary: '#ffe45c' },
  }),
  square: extendTheme(themes.cobalt, { corners: { outer: 4, joined: 0 } }),
};

const ExtendThemeExample: FC = () => {
  const [look, setLook] = useState<Look>('lemon');

  return (
    <View style={styles.example}>
      <Segments label="Look" options={LOOKS} value={look} onChange={setLook} />
      <EverykitProvider theme={THEMES[look]}>
        <Card>
          <Text variant="heading">Ferry to Vis</Text>
          <Text color="muted">Leaves at 9:40 from pier 3</Text>
          <Group direction="row" equal>
            <Button variant="secondary">Timetable</Button>
            <Button>Buy</Button>
          </Group>
        </Card>
      </EverykitProvider>
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 16 },
});

export { ExtendThemeExample };
