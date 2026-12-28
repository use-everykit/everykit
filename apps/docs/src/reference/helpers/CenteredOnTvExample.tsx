import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Card, centeredOnTv, Text } from '@everykit/ui';

const SHOWS: readonly string[] = ['The Beekeeper', 'Winter Harbor', 'Two Bridges'];

const CenteredOnTvExample: FC = () => {
  const [saved, setSaved] = useState<readonly string[]>(['Winter Harbor']);

  return (
    <View style={styles.shows}>
      {SHOWS.map((show) => {
        const isSaved = saved.includes(show);
        return (
          <View key={show} {...centeredOnTv}>
            <Card>
              <Text variant="heading">{show}</Text>
              <Text color="muted">New episodes every Friday</Text>
              <Button
                variant="secondary"
                icon={isSaved ? 'check' : 'plus'}
                onPress={() =>
                  setSaved(isSaved ? saved.filter((one) => one !== show) : [...saved, show])
                }
              >
                {isSaved ? 'On my list' : 'Add to my list'}
              </Button>
            </Card>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  shows: { gap: 12 },
});

export { CenteredOnTvExample };
