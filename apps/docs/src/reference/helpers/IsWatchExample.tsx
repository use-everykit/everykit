import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, isWatch, Text } from '@everykit/ui';

const IsWatchExample: FC = () => {
  const [laps, setLaps] = useState<number>(6);

  return (
    <View style={styles.example}>
      <Text variant={isWatch ? 'heading' : 'title'}>{`${laps} laps`}</Text>
      {!isWatch && <Text color="muted">{`${laps * 50} meters in the outdoor pool`}</Text>}
      <Button icon="plus" onPress={() => setLaps(laps + 1)}>
        {isWatch ? 'Lap' : 'Count another lap'}
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 10 },
});

export { IsWatchExample };
