import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchDialog, WatchFrame, WatchWorkout, type RunningTime } from '@everykit/ui';

const WatchWorkoutExample: FC = () => {
  const [time, setTime] = useState<RunningTime>({ passed: 1526 });
  const [isAsking, setIsAsking] = useState<boolean>(false);

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchWorkout
          icon="bike"
          title="11.8"
          detail="km at 27.9 km/h"
          heart={{ rate: 141, zone: 3 }}
          value={time}
          onChange={setTime}
          onEnd={() => setIsAsking(true)}
        />
        <WatchDialog
          open={isAsking}
          title="End this ride?"
          action="End"
          onClose={() => setIsAsking(false)}
          onConfirm={() => {
            setTime({ passed: 0 });
            setIsAsking(false);
          }}
        />
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchWorkoutExample };
