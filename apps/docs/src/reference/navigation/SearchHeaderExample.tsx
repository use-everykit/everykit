import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, ListItem, SearchHeader } from '@everykit/ui';

type Scope = 'all' | 'train' | 'bus';

interface Stop {
  readonly name: string;
  readonly by: 'train' | 'bus';
}

const STOPS: readonly Stop[] = [
  { name: 'Market square', by: 'bus' },
  { name: 'Main station', by: 'train' },
  { name: 'Marina', by: 'bus' },
  { name: 'Riverside', by: 'train' },
];

const SearchHeaderExample: FC = () => {
  const [query, setQuery] = useState<string>('ma');
  const [scope, setScope] = useState<Scope>('all');
  const found = STOPS.filter(
    ({ name, by }) =>
      (scope === 'all' || by === scope) && name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <View style={styles.page}>
      <SearchHeader
        label="Find a stop"
        value={query}
        onChange={setQuery}
        onBack={() => setQuery('')}
        scopes={[
          { value: 'all', label: 'All' },
          { value: 'train', label: 'Trains', icon: 'train' },
          { value: 'bus', label: 'Buses', icon: 'bus' },
        ]}
        scope={scope}
        onScopeChange={setScope}
      />
      <Group>
        {found.length === 0 && <ListItem title="No stop with this name" />}
        {found.map(({ name, by }) => (
          <ListItem key={name} icon={by} title={name} />
        ))}
      </Group>
    </View>
  );
};

const styles = StyleSheet.create({
  page: { gap: 14 },
});

export { SearchHeaderExample };
