import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, WatchDirections, WatchFrame } from '@everykit/ui';

const TURNS = [
  { icon: 'turn-left', distance: '250 m', text: 'Left into Quay Street' },
  { icon: 'arrow-up', distance: '1.1 km', text: 'Straight on along the canal' },
  { icon: 'turn-right', distance: '80 m', text: 'Right at the bakery' },
] as const;

const WatchDirectionsExample: FC = () => {
  const [index, setIndex] = useState<number>(0);
  const { icon, distance, text } = TURNS[index] ?? TURNS[0];

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchDirections icon={icon} distance={distance} text={text} arrival="17:35" />
      </WatchFrame>
      <Button variant="secondary" size="small" onPress={() => setIndex((index + 1) % TURNS.length)}>
        Next turn
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center', gap: 16 },
});

export { WatchDirectionsExample };
