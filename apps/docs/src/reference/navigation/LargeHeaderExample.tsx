import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, IconButton, LargeHeader, ListItem } from '@everykit/ui';

const PLANTS: readonly string[] = ['Fern in the hall', 'Basil', 'Lemon tree', 'Aloe'];

const LargeHeaderExample: FC = () => {
  const [count, setCount] = useState<number>(2);

  return (
    <View style={styles.page}>
      <LargeHeader
        title="Plants"
        trailing={
          <IconButton
            icon="plus"
            label="Add a plant"
            variant="primary"
            disabled={count === PLANTS.length}
            onPress={() => setCount(count + 1)}
          />
        }
      />
      <Group>
        {PLANTS.slice(0, count).map((plant) => (
          <ListItem key={plant} icon="leaf" title={plant} />
        ))}
      </Group>
    </View>
  );
};

const styles = StyleSheet.create({
  page: { gap: 16 },
});

export { LargeHeaderExample };
