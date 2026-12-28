import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Button,
  Card,
  EverykitProvider,
  RadioGroup,
  Text,
  themes,
  type Option,
} from '@everykit/ui';

type Name = keyof typeof themes;

const NAMES: readonly Option<Name>[] = [
  { value: 'aubergine', label: 'Aubergine' },
  { value: 'harbour', label: 'Harbour' },
  { value: 'moss', label: 'Moss' },
  { value: 'brick', label: 'Brick' },
];

const ThemesExample: FC = () => {
  const [name, setName] = useState<Name>('harbour');
  const [isMember, setIsMember] = useState<boolean>(true);

  return (
    <View style={styles.example}>
      <RadioGroup label="Theme" options={NAMES} value={name} onChange={setName} />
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
