import { useState, type FC } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { Group, ListItem, ScrollHeader, ScrollTitle, useHeaderScroll } from '@everykit/ui';

const WALKS: readonly string[] = [
  'Mill pond',
  'Old railway',
  'Castle hill',
  'Three bridges',
  'Heather moor',
  'Harbor wall',
  'Quarry lake',
  'Orchard path',
];

const ScrollHeaderExample: FC = () => {
  const scroll = useHeaderScroll();
  const [isReversed, setIsReversed] = useState<boolean>(false);

  return (
    <View style={styles.screen}>
      <ScrollHeader
        title="Walks nearby"
        scroll={scroll}
        actions={[
          { icon: 'swap', label: 'Reverse the order', onPress: () => setIsReversed(!isReversed) },
        ]}
      />
      <ScrollView {...scroll.listProps} nestedScrollEnabled contentContainerStyle={styles.list}>
        <ScrollTitle scroll={scroll}>Walks nearby</ScrollTitle>
        <Group>
          {(isReversed ? [...WALKS].reverse() : WALKS).map((walk) => (
            <ListItem key={walk} icon="route" title={walk} />
          ))}
        </Group>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  // In an app the screen is as high as the window: flex: 1.
  screen: { height: 380 },
  list: { gap: 12, paddingVertical: 8 },
});

export { ScrollHeaderExample };
