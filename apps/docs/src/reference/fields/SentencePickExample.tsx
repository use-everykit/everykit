import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Sentence, SentencePick, Text, type Option } from '@everykit/ui';

type Radius = '2' | '5' | '20';

const ROOMS: Readonly<Record<Radius, number>> = { '2': 4, '5': 17, '20': 63 };
const DISTANCES: readonly Option<Radius>[] = [
  { value: '2', label: 'within 2 km' },
  { value: '5', label: 'within 5 km' },
  { value: '20', label: 'within 20 km' },
];

const SentencePickExample: FC = () => {
  const [radius, setRadius] = useState<Radius>('5');

  return (
    <View style={styles.search}>
      <Sentence label="Where to look">
        Show me rooms{' '}
        <SentencePick label="Distance" options={DISTANCES} value={radius} onChange={setRadius} /> of
        the university.
      </Sentence>
      <Text color="muted">{ROOMS[radius]} rooms found</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  search: { gap: 12 },
});

export { SentencePickExample };
