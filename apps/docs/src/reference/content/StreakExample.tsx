import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Streak } from '@everykit/ui';

const DAYS: readonly string[] = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

const StreakExample: FC = () => {
  const [isDone, setIsDone] = useState<boolean>(false);

  return (
    <View style={styles.all}>
      <Streak
        count={isDone ? 24 : 23}
        title="days of Portuguese in a row"
        week={DAYS.map((label, index) => ({ label, done: index < 3 || (index === 3 && isDone) }))}
        note={
          isDone
            ? { icon: 'check', text: 'Done for today' }
            : { icon: 'clock', text: 'Practice before midnight to keep it' }
        }
      />
      <Button variant="secondary" onPress={() => setIsDone(!isDone)}>
        {isDone ? 'Undo' : 'Practice now'}
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  all: { gap: 16 },
});

export { StreakExample };
