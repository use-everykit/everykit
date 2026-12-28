import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Pressable, RING_ROOM, Text } from '@everykit/ui';

const RingRoomExample: FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <View style={styles.example}>
      <Text variant="heading">About this trail</Text>
      <Text>
        The path follows the river for five kilometers and climbs to the old mill at the end.
      </Text>
      {isOpen && (
        <Text>Bring boots from October to April, as the meadow behind the bridge floods.</Text>
      )}
      <Pressable
        role="button"
        aria-expanded={isOpen}
        onPress={() => setIsOpen(!isOpen)}
        style={styles.more}
      >
        <Text weight="semibold" color="primary">
          {isOpen ? 'Show less' : 'Read more'}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 8 },
  more: { ...RING_ROOM, alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center' },
});

export { RingRoomExample };
