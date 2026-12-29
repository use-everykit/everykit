import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Button,
  Card,
  EverykitProvider,
  Swatches,
  Text,
  themes,
  type Swatch,
  type ThemeName,
} from '@everykit/ui';

const isThemeName = (name: string): name is ThemeName => name in themes;

const OPTIONS: readonly Swatch<ThemeName>[] = Object.keys(themes)
  .filter(isThemeName)
  .map((name) => ({ value: name, label: name, color: themes[name].light.primary }));

const ThemesExample: FC = () => {
  const [name, setName] = useState<ThemeName>('harbour');
  const [isMember, setIsMember] = useState<boolean>(true);

  return (
    <View style={styles.example}>
      <Swatches label="Theme" options={OPTIONS} value={name} onChange={setName} />
      <EverykitProvider theme={themes[name]}>
        <Card>
          <Text variant="heading">Rowing club</Text>
          <Text color="muted">Open water on Saturdays at 8:00</Text>
          <Button
            variant={isMember ? 'secondary' : 'primary'}
            onPress={() => setIsMember(!isMember)}
          >
            {isMember ? 'Leave the club' : 'Join the club'}
          </Button>
        </Card>
      </EverykitProvider>
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 16 },
});

export { ThemesExample };
