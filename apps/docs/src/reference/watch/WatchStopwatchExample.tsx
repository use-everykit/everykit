import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchFrame, WatchStopwatch, type StopwatchTime } from '@everykit/ui';

const WatchStopwatchExample: FC = () => {
  const [time, setTime] = useState<StopwatchTime>({ passed: 187.4, laps: [61.2, 123.9] });

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchStopwatch value={time} onChange={setTime} />
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchStopwatchExample };
