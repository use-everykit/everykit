import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Card, Reactions, Text, type IconOption } from '@everykit/ui';

type Reaction = 'like' | 'love' | 'funny' | 'sad';

const REACTIONS: readonly IconOption<Reaction>[] = [
  { value: 'like', label: 'Like', icon: 'thumb-up' },
  { value: 'love', label: 'Love', icon: 'heart' },
  { value: 'funny', label: 'Funny', icon: 'face-happy' },
  { value: 'sad', label: 'Sad', icon: 'face-sad' },
];

const ReactionsExample: FC = () => {
  const [mine, setMine] = useState<Reaction | undefined>('love');

  return (
    <View style={styles.post}>
      <Card>
        <Text>We found the cat. He was asleep in the laundry basket the whole time.</Text>
      </Card>
      <Reactions
        label="Reactions to the post"
        options={REACTIONS}
        counts={{ like: 12, love: 31, funny: 8 }}
        value={mine}
        onChange={setMine}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  post: { gap: 8 },
});

export { ReactionsExample };
