import { useState, type FC } from 'react';
import { StyleSheet, Vibration, View } from 'react-native';

import { WatchBreathing, WatchFrame, type RunningTime } from '@everykit/ui';

const WatchBreathingExample: FC = () => {
  const [time, setTime] = useState<RunningTime>({ passed: 0 });

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchBreathing
          pace={{ in: 4, hold: 2, out: 6 }}
          count={6}
          value={time}
          onChange={setTime}
          onStep={(step) => Vibration.vibrate(step === 'in' ? 120 : 60)}
        />
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchBreathingExample };
