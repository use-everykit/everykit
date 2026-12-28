import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchFrame, WatchStepper } from '@everykit/ui';

const WatchStepperExample: FC = () => {
  const [degrees, setDegrees] = useState<number>(180);

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchStepper
          label="Oven"
          value={degrees}
          onChange={setDegrees}
          min={50}
          max={250}
          step={10}
          detail="Ready in 12 min"
          format={(value) => `${value}°`}
        />
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchStepperExample };
