import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Card, PageDots, Text } from '@everykit/ui';

const TIPS: readonly string[] = [
  'Water in the morning, when the soil is still cool.',
  'Turn the pots a little every week, so the plants grow straight.',
  'Yellow leaves are more often a sign of too much water than of too little.',
];

const PageDotsExample: FC = () => {
  const [index, setIndex] = useState<number>(0);

  return (
    <View style={styles.tips}>
      <Card style={styles.tip}>
        <Text>{TIPS[index]}</Text>
      </Card>
      <PageDots count={TIPS.length} page={index + 1} />
      <Button variant="secondary" onPress={() => setIndex((index + 1) % TIPS.length)}>
        Next tip
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  tips: { gap: 14 },
  tip: { minHeight: 90 },
});

export { PageDotsExample };
