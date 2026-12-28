import { useState, type FC } from 'react';
import { StyleSheet } from 'react-native';

import { Button, ScrollView, useScrollDirection } from '@everykit/ui';

const TOPICS: readonly string[] = [
  'Gardening',
  'Local history',
  'Cycling',
  'Baking',
  'Birdwatching',
  'Board games',
  'Pottery',
];

const UseScrollDirectionExample: FC = () => {
  const [topic, setTopic] = useState<string>('Cycling');
  const { style, contentContainerStyle } = useScrollDirection();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={style}
      contentContainerStyle={[styles.topics, contentContainerStyle]}
    >
      {TOPICS.map((name) => (
        <Button
          key={name}
          size="small"
          variant={name === topic ? 'primary' : 'secondary'}
          onPress={() => setTopic(name)}
        >
          {name}
        </Button>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  topics: { gap: 8, padding: 4 },
});

export { UseScrollDirectionExample };
