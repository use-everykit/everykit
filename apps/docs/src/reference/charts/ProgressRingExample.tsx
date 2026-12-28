import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { ProgressRing } from '@everykit/ui';

const ProgressRingExample: FC = () => (
  <View style={styles.rings}>
    <ProgressRing label="Downloading the map of Norway" value={0.42} />
    <ProgressRing label="Chapters read" value={9 / 14} size={104}>
      9 of 14
    </ProgressRing>
  </View>
);

const styles = StyleSheet.create({
  rings: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 28 },
});

export { ProgressRingExample };
