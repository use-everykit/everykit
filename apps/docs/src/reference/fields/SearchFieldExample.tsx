import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { SearchField, Text, type SearchResult } from '@everykit/ui';

type Station = 'campanha' | 'saobento' | 'coimbra' | 'oriente';

const STATIONS: readonly SearchResult<Station>[] = [
  { value: 'campanha', label: 'Porto Campanhã', icon: 'train', detail: '12 platforms' },
  { value: 'saobento', label: 'Porto São Bento', icon: 'train', detail: '8 platforms' },
  { value: 'coimbra', label: 'Coimbra-B', icon: 'train', detail: '4 platforms' },
  { value: 'oriente', label: 'Lisboa Oriente', icon: 'train', detail: '8 platforms' },
];

const SearchFieldExample: FC = () => {
  const [query, setQuery] = useState<string>('po');
  const [from, setFrom] = useState<Station>('coimbra');
  const start = STATIONS.find(({ value }) => value === from);

  return (
    <View style={styles.search}>
      <Text>Leaving from {start?.label}</Text>
      <SearchField
        label="Find a station"
        value={query}
        onChange={setQuery}
        results={STATIONS.filter(({ label }) => label.toLowerCase().includes(query.toLowerCase()))}
        onPick={(station) => {
          setFrom(station);
          setQuery('');
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  search: { gap: 12 },
});

export { SearchFieldExample };
