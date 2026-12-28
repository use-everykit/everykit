import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { contrast, Segments, Text, type Option } from '@everykit/ui';

type Paint = 'plum' | 'clay' | 'sand';

const PAINTS: readonly Option<Paint>[] = [
  { value: 'plum', label: 'Plum' },
  { value: 'clay', label: 'Clay' },
  { value: 'sand', label: 'Sand' },
];

const COLORS: Readonly<Record<Paint, string>> = {
  plum: '#5c2450',
  clay: '#b8623c',
  sand: '#d9b98a',
};

const WHITE: string = '#ffffff';

const ContrastExample: FC = () => {
  const [paint, setPaint] = useState<Paint>('clay');
  const ratio = contrast(WHITE, COLORS[paint]);

  return (
    <View style={styles.example}>
      <Segments label="Background" options={PAINTS} value={paint} onChange={setPaint} />
      <View style={[styles.sign, { backgroundColor: COLORS[paint] }]}>
        <Text variant="heading" style={{ color: WHITE }}>
          Open until six
        </Text>
      </View>
      <Text>
        {`${ratio.toFixed(1)} to 1. ${ratio >= 4.5 ? 'Fine for small text.' : 'Too low for small text.'}`}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 14 },
  sign: { padding: 20, borderRadius: 17 },
});

export { ContrastExample };
