import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, ProgressBar, Text } from '@everykit/ui';

const LESSONS: number = 8;

const ProgressBarExample: FC = () => {
  const [finished, setFinished] = useState<number>(3);

  return (
    <View style={styles.course}>
      <Text weight="semibold">{`${finished} of ${LESSONS} lessons finished`}</Text>
      <ProgressBar label="Sourdough course" value={finished / LESSONS} />
      <Button
        variant="secondary"
        onPress={() => setFinished(finished === LESSONS ? 0 : finished + 1)}
      >
        {finished === LESSONS ? 'Start again' : 'Finish a lesson'}
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  course: { gap: 14 },
});

export { ProgressBarExample };
