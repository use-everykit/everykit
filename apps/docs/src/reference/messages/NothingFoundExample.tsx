import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, ListItem, NothingFound, SearchField } from '@everykit/ui';

const PLANTS: readonly string[] = ['Monstera', 'Peace lily', 'Rubber plant', 'Snake plant'];

const NothingFoundExample: FC = () => {
  const [query, setQuery] = useState<string>('monstrea');
  const found = PLANTS.filter((plant) => plant.toLowerCase().includes(query.toLowerCase()));

  return (
    <View style={styles.search}>
      <SearchField label="Search plants" value={query} onChange={setQuery} />
      {found.length === 0 ? (
        <NothingFound query={query} suggestions={['Monstera', 'Snake plant']} onPick={setQuery} />
      ) : (
        <Group>
          {found.map((plant) => (
            <ListItem key={plant} icon="leaf" title={plant} />
          ))}
        </Group>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  search: { gap: 20 },
});

export { NothingFoundExample };
