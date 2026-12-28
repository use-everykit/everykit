import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, gapForRing, Text } from '@everykit/ui';

const SPEEDS: readonly number[] = [0.8, 1, 1.25, 1.5];

const GapForRingExample: FC = () => {
  const [speed, setSpeed] = useState<number>(1);

  return (
    <View style={styles.example}>
      <Text variant="label">Playback speed</Text>
      <View style={styles.speeds}>
        {SPEEDS.map((one) => (
          <Button
            key={one}
            size="small"
            variant={one === speed ? 'primary' : 'secondary'}
            onPress={() => setSpeed(one)}
          >
            {`${one}×`}
          </Button>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 10 },
  speeds: { flexDirection: 'row', flexWrap: 'wrap', gap: gapForRing(4) },
});

export { GapForRingExample };
