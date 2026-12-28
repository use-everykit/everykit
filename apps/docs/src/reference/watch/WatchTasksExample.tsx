import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchFrame, WatchScreen, WatchTasks, type WatchTask } from '@everykit/ui';

type Chore = 'filter' | 'plants' | 'keys' | 'rent';

const CHORES: readonly WatchTask<Chore>[] = [
  { value: 'keys', label: 'Return the keys', detail: 'Before 17:00' },
  { value: 'filter', label: 'Buy a filter' },
  { value: 'plants', label: 'Water the ferns' },
  { value: 'rent', label: 'Pay the rent' },
];

const WatchTasksExample: FC = () => {
  const [done, setDone] = useState<readonly Chore[]>(['rent']);

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchScreen title="Today">
          <WatchTasks tasks={CHORES} value={done} onChange={setDone} />
        </WatchScreen>
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchTasksExample };
