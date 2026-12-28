import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchFrame, WatchHeartRate, WatchScreen } from '@everykit/ui';

const SINCE_NOON: readonly number[] = [64, 66, 63, 71, 88, 102, 97, 84, 76, 72, 70, 74, 69, 67];

const WatchHeartRateExample: FC = () => (
  <View style={styles.center}>
    <WatchFrame>
      <WatchScreen>
        <WatchHeartRate rate={68} history={SINCE_NOON} detail="Since noon" />
      </WatchScreen>
    </WatchFrame>
  </View>
);

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchHeartRateExample };
