import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { centersRowsOnTv, Group, Icon, ListItem, ScrollView, Text } from '@everykit/ui';

const STATIONS: readonly string[] = [
  'Coast Radio',
  'Jazz at Night',
  'Morning Talk',
  'Old Vinyl',
  'Choir and Organ',
  'Folk Hour',
];

const CentersRowsOnTvExample: FC = () => {
  const [station, setStation] = useState<string>('Jazz at Night');

  return (
    <View style={styles.example}>
      <Text>{`Playing ${station}`}</Text>
      <ScrollView {...centersRowsOnTv} style={styles.list}>
        <Group>
          {STATIONS.map((name) => (
            <ListItem
              key={name}
              title={name}
              icon="radio"
              trailing={name === station ? <Icon name="check" /> : null}
              onPress={() => setStation(name)}
            />
          ))}
        </Group>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 12 },
  list: { maxHeight: 200 },
});

export { CentersRowsOnTvExample };
