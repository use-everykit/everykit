import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { SeatMap, Text } from '@everykit/ui';

const TAKEN: readonly string[] = ['1A', '1B', '2D', '3A', '4C', '4D'];

const SeatMapExample: FC = () => {
  const [seats, setSeats] = useState<readonly string[]>(['2A', '2B']);

  return (
    <View style={styles.page}>
      <Text weight="semibold">
        {seats.length === 0 ? 'Choose two seats' : `Your seats: ${seats.join(', ')}`}
      </Text>
      <SeatMap
        label="Seats in coach 7"
        layout="2+2"
        rows={5}
        taken={TAKEN}
        max={2}
        value={seats}
        onChange={setSeats}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  page: { alignItems: 'center', gap: 16 },
});

export { SeatMapExample };
