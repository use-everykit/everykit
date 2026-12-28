import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, PasswordField, passwordLevel, Text } from '@everykit/ui';

const ADVICE = [
  'Far too short',
  'Easy to guess',
  'A few more characters would help',
  'Long enough for most things',
  'Nothing to add',
] as const;

const PasswordLevelExample: FC = () => {
  const [password, setPassword] = useState<string>('lantern7');
  const level = passwordLevel(password);

  return (
    <View style={styles.example}>
      <PasswordField
        label="Password for the shared folder"
        value={password}
        onChange={setPassword}
        strength={level}
      />
      <Text color="muted">{ADVICE[level]}</Text>
      <Button variant="secondary" onPress={() => setPassword('copper kettle on a slow train')}>
        Use a long phrase
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 12 },
});

export { PasswordLevelExample };
