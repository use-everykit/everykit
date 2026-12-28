import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { RecentSearches, SearchField } from '@everykit/ui';

const RecentSearchesExample: FC = () => {
  const [query, setQuery] = useState<string>('');
  const [recent, setRecent] = useState<readonly string[]>([
    'cabins near Bergen',
    'night train to Vienna',
    'ferry with a car',
  ]);

  return (
    <View style={styles.search}>
      <SearchField
        label="Search trips"
        value={query}
        onChange={setQuery}
        onSubmitEditing={() => setRecent([query, ...recent.filter((text) => text !== query)])}
      />
      <RecentSearches
        label="Recent searches"
        items={recent}
        onPick={setQuery}
        onRemove={(removed) => setRecent(recent.filter((text) => text !== removed))}
        onClear={() => setRecent([])}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  search: { gap: 12 },
});

export { RecentSearchesExample };
