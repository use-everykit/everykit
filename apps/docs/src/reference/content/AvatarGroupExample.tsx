import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { AvatarGroup, Button, Text, type Person } from '@everykit/ui';

const CREW: readonly Person[] = [
  { name: 'Hanna Virtanen', variant: 'primary' },
  { name: 'Idris Bello' },
  { name: 'Paula Reyes', variant: 'accent' },
  { name: 'Sven Dahl' },
  { name: 'Mina Park', variant: 'primary' },
];
const ME: Person = { name: 'Noor Haddad', variant: 'accent' };

const AvatarGroupExample: FC = () => {
  const [isIn, setIsIn] = useState<boolean>(false);

  return (
    <View style={styles.trip}>
      <Text variant="heading">Rowing on Sunday</Text>
      <AvatarGroup people={isIn ? [ME, ...CREW] : CREW} max={4} />
      <Button variant="secondary" onPress={() => setIsIn(!isIn)}>
        {isIn ? 'Leave the boat' : 'Take a seat'}
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  trip: { gap: 12 },
});

export { AvatarGroupExample };
