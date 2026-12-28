import { useRef, useState, type FC } from 'react';
import { StyleSheet, View, type HostInstance } from 'react-native';

import { Button, giveFocus, Group, Text } from '@everykit/ui';

const CHANNELS: readonly string[] = ['Harbor news', 'Slow cooking', 'Night trains'];

const GiveFocusExample: FC = () => {
  const first = useRef<HostInstance>(null);
  const [focused, setFocused] = useState<string>('');

  return (
    <View style={styles.example}>
      <Group>
        {CHANNELS.map((name, index) => (
          <Button
            key={name}
            {...(index === 0 && { ref: first })}
            variant="secondary"
            onFocus={() => setFocused(name)}
          >
            {name}
          </Button>
        ))}
      </Group>
      <Text>{focused === '' ? 'No channel has the focus.' : `The focus is on ${focused}.`}</Text>
      <Button icon="arrow-up" onPress={() => giveFocus(first.current)}>
        Back to the first channel
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 14 },
});

export { GiveFocusExample };
