import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Gauge, Slider } from '@everykit/ui';

const detailOf = (celsius: number): string => {
  if (celsius < 2) return 'Too cold, vegetables will freeze';
  return celsius > 6 ? 'Too warm for milk and meat' : 'Right for milk and meat';
};

const GaugeExample: FC = () => {
  const [celsius, setCelsius] = useState<number>(4);

  return (
    <View style={styles.fridge}>
      <Gauge
        label="Fridge temperature"
        value={celsius}
        min={-2}
        max={12}
        good={[2, 6]}
        format={(value) => `${value} °C`}
        detail={detailOf(celsius)}
      />
      <Slider label="Temperature" value={celsius} min={-2} max={12} onChange={setCelsius} />
    </View>
  );
};

const styles = StyleSheet.create({
  fridge: { gap: 20 },
});

export { GaugeExample };
