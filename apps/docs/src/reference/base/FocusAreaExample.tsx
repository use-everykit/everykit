import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Card, FocusArea, Group, Text } from '@everykit/ui';

const CHANNELS: readonly string[] = ['News', 'Nature', 'Cooking'];

const FocusAreaExample: FC = () => {
  const [channel, setChannel] = useState<string>('Nature');
  const [isRecording, setIsRecording] = useState<boolean>(false);

  return (
    <View style={styles.page}>
      <FocusArea style={styles.side}>
        <Group>
          {CHANNELS.map((name) => (
            <Button
              key={name}
              variant={name === channel ? 'primary' : 'secondary'}
              onPress={() => setChannel(name)}
            >
              {name}
            </Button>
          ))}
        </Group>
      </FocusArea>
      <FocusArea style={styles.main}>
        <Card>
          <Text variant="heading">{channel}</Text>
          <Text color="muted">Next program at 20:15</Text>
          <Button icon="record" variant="secondary" onPress={() => setIsRecording(!isRecording)}>
            {isRecording ? 'Recording' : 'Record'}
          </Button>
        </Card>
      </FocusArea>
    </View>
  );
};

const styles = StyleSheet.create({
  page: { flexDirection: 'row', gap: 12 },
  side: { width: 120 },
  main: { flex: 1 },
});

export { FocusAreaExample };
