import { useState, type FC } from 'react';
import { StyleSheet, Vibration, View } from 'react-native';

import { WatchFrame, WatchTimer, type TimerTime } from '@everykit/ui';

const TEA: TimerTime = { length: 240, passed: 0 };

const WatchTimerExample: FC = () => {
  const [time, setTime] = useState<TimerTime>(TEA);

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchTimer
          label="Green tea"
          value={time}
          onChange={setTime}
          onFinish={() => Vibration.vibrate([0, 400, 200, 400])}
          onClose={() => setTime(TEA)}
        />
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchTimerExample };
