import { useState, type FC } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { FloatingButton, Group, ListItem } from '@everykit/ui';

const FIRST_NOTES: readonly string[] = [
  'Paint for the shed',
  'Questions for the vet',
  'Books to return',
  'Seeds for April',
  'Gift ideas for Mara',
  'Bike lock code',
];

const FloatingButtonExample: FC = () => {
  const [notes, setNotes] = useState<readonly string[]>(FIRST_NOTES);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  return (
    <View style={styles.screen}>
      <ScrollView
        scrollEventThrottle={50}
        onScroll={({ nativeEvent }) => setIsScrolled(nativeEvent.contentOffset.y > 20)}
        contentContainerStyle={styles.list}
      >
        <Group>
          {notes.map((note) => (
            <ListItem key={note} icon="note" title={note} />
          ))}
        </Group>
      </ScrollView>
      <FloatingButton
        icon="plus"
        compact={isScrolled}
        onPress={() => setNotes([`Note ${notes.length + 1}`, ...notes])}
      >
        New note
      </FloatingButton>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { height: 340 },
  list: { paddingBottom: 96 },
});

export { FloatingButtonExample };
