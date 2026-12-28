import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Chips, Text, type Option } from '@everykit/ui';

type Feature = 'parking' | 'pets' | 'kitchen' | 'wifi' | 'pool';

const FEATURES: readonly Option<Feature>[] = [
  { value: 'parking', label: 'Parking', icon: 'parking' },
  { value: 'pets', label: 'Pets allowed', icon: 'paw' },
  { value: 'kitchen', label: 'Kitchen', icon: 'pot' },
  { value: 'wifi', label: 'Wi-Fi', icon: 'wifi' },
  { value: 'pool', label: 'Pool' },
];

const ChipsExample: FC = () => {
  const [wanted, setWanted] = useState<readonly Feature[]>(['pets', 'wifi']);

  return (
    <View style={styles.page}>
      <Chips label="What the house needs" options={FEATURES} value={wanted} onChange={setWanted} />
      <Text variant="small" color="muted">
        {wanted.length === 0 ? 'No filters' : `${wanted.length} of ${FEATURES.length} filters on`}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  page: { gap: 12 },
});

export { ChipsExample };
