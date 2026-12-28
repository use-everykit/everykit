import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Button,
  Card,
  createTheme,
  EverykitProvider,
  Segments,
  Text,
  type Option,
  type Theme,
} from '@everykit/ui';

type Brand = 'plum' | 'teal' | 'rust';

const BRANDS: readonly Option<Brand>[] = [
  { value: 'plum', label: 'Plum' },
  { value: 'teal', label: 'Teal' },
  { value: 'rust', label: 'Rust' },
];

const THEMES: Readonly<Record<Brand, Theme>> = {
  plum: createTheme({ brand: '#6b2358' }),
  teal: createTheme({ brand: '#0f5f5c', accent: '#ffd08a' }),
  rust: createTheme({ brand: '#9c3d12', corners: { outer: 8 } }),
};

const CreateThemeExample: FC = () => {
  const [brand, setBrand] = useState<Brand>('teal');
  const [isSaved, setIsSaved] = useState<boolean>(false);

  return (
    <View style={styles.example}>
      <Segments label="Brand color" options={BRANDS} value={brand} onChange={setBrand} />
      <EverykitProvider theme={THEMES[brand]}>
        <Card>
          <Text variant="heading">Pottery class</Text>
          <Text color="muted">Six evenings, clay included</Text>
          <Button icon={isSaved ? 'check' : 'heart'} onPress={() => setIsSaved(!isSaved)}>
            {isSaved ? 'Saved' : 'Save for later'}
          </Button>
        </Card>
      </EverykitProvider>
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 16 },
});

export { CreateThemeExample };
