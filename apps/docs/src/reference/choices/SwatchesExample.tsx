import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Swatches, Text, type Swatch } from '@everykit/ui';

type Paint = 'chalk' | 'mustard' | 'terracotta' | 'sage' | 'navy';

const PAINTS: readonly Swatch<Paint>[] = [
  { value: 'chalk', label: 'Chalk', color: '#f6f3ec' },
  { value: 'mustard', label: 'Mustard', color: '#d9a62e' },
  { value: 'terracotta', label: 'Terracotta', color: '#b9573a' },
  { value: 'sage', label: 'Sage', color: '#8fa383' },
  { value: 'navy', label: 'Navy', color: '#1f2f4d' },
];

const SwatchesExample: FC = () => {
  const [paint, setPaint] = useState<Paint>('sage');

  return (
    <View style={styles.page}>
      <Text>{`Wall paint: ${PAINTS.find(({ value }) => value === paint)?.label ?? ''}`}</Text>
      <Swatches label="Wall paint" options={PAINTS} value={paint} onChange={setPaint} />
    </View>
  );
};

const styles = StyleSheet.create({
  page: { gap: 12 },
});

export { SwatchesExample };
