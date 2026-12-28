import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { LabResult } from '@everykit/ui';

const LabResultExample: FC = () => (
  <View style={styles.results}>
    <LabResult
      name="Vitamin D"
      value={16}
      unit="ng/mL"
      range={[20, 50]}
      scale={[0, 70]}
      note="A bit low, as for many people in winter. Your doctor will call you."
    />
    <LabResult name="Sodium" value={140} unit="mmol/L" range={[135, 145]} scale={[125, 155]} />
  </View>
);

const styles = StyleSheet.create({
  results: { gap: 28 },
});

export { LabResultExample };
