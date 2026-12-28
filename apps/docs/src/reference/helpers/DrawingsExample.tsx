import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { drawings, Icon, SearchField, Text, type IconName } from '@everykit/ui';

const isIconName = (name: string): name is IconName => name in drawings;

const NAMES: readonly IconName[] = Object.keys(drawings).filter(isIconName);

const DrawingsExample: FC = () => {
  const [query, setQuery] = useState<string>('clo');
  const found = NAMES.filter((name) => name.includes(query.trim().toLowerCase()));

  return (
    <View style={styles.example}>
      <SearchField label={`Search ${NAMES.length} icons`} value={query} onChange={setQuery} />
      <View style={styles.icons}>
        {found.slice(0, 8).map((name) => (
          <View key={name} style={styles.icon}>
            <Icon name={name} />
            <Text variant="small">{name}</Text>
          </View>
        ))}
      </View>
      {found.length === 0 && <Text color="muted">No icon has this name.</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 16 },
  icons: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  icon: { width: 92, alignItems: 'center', gap: 6 },
});

export { DrawingsExample };
