import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, StampCard } from '@everykit/ui';

const GOAL: number = 10;

const StampCardExample: FC = () => {
  const [stamps, setStamps] = useState<number>(6);
  const isFull = stamps === GOAL;

  return (
    <View style={styles.all}>
      <StampCard
        title="Corner Coffee"
        detail={isFull ? 'This one is on us' : `${GOAL - stamps} more until a free cup`}
        icon="cup"
        stamps={stamps}
        goal={GOAL}
      />
      <Button variant="secondary" onPress={() => setStamps(isFull ? 0 : stamps + 1)}>
        {isFull ? 'Start a new card' : 'Buy a coffee'}
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  all: { gap: 16 },
});

export { StampCardExample };
