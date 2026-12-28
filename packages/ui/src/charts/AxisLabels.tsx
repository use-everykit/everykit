import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { AxisText } from './AxisText';

interface AxisLabelsProps {
  readonly labels: readonly string[];
}

const AxisLabels: FC<AxisLabelsProps> = ({ labels }) => {
  return (
    <View style={styles.labels}>
      {labels.map((label, index) => (
        <AxisText
          key={index}
          style={[
            styles.label,
            index > 0 && (index < labels.length - 1 ? styles.middle : styles.last),
          ]}
        >
          {label}
        </AxisText>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  labels: { flexDirection: 'row', justifyContent: 'space-between', gap: 18, paddingTop: 8 },
  label: { flexShrink: 1 },
  middle: { textAlign: 'center' },
  last: { textAlign: 'end' },
});

const MemoAxisLabels = memo(AxisLabels);

export { MemoAxisLabels as AxisLabels, type AxisLabelsProps };
