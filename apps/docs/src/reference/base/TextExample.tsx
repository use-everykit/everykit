import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '@everykit/ui';

const TextExample: FC = () => (
  <View style={styles.recipe}>
    <Text variant="label" color="muted">
      Dinner, 40 minutes
    </Text>
    <Text variant="title">Lentil soup with lemon</Text>
    <Text>
      Fry the onions slowly until they are brown. <Text weight="semibold">Do not add salt yet</Text>
      , or the lentils stay hard.
    </Text>
    <Text variant="heading" style={styles.heading}>
      Before you serve
    </Text>
    <Text>Stir in the lemon juice and a spoon of olive oil.</Text>
    <Text variant="small" color="muted">
      Keeps for three days in the fridge.
    </Text>
  </View>
);

const styles = StyleSheet.create({
  recipe: { gap: 8 },
  heading: { marginTop: 12 },
});

export { TextExample };
