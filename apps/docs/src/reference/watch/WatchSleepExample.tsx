import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchFrame, WatchScreen, WatchSleep, type SleepSpan } from '@everykit/ui';

const NIGHT: readonly SleepSpan[] = [
  { stage: 'light', minutes: 31 },
  { stage: 'deep', minutes: 64 },
  { stage: 'light', minutes: 48 },
  { stage: 'dreams', minutes: 27 },
  { stage: 'awake', minutes: 11 },
  { stage: 'light', minutes: 72 },
  { stage: 'deep', minutes: 33 },
  { stage: 'light', minutes: 55 },
  { stage: 'dreams', minutes: 52 },
];

const WatchSleepExample: FC = () => (
  <View style={styles.center}>
    <WatchFrame>
      <WatchScreen title="Last night">
        <WatchSleep from="22:55" stages={NIGHT} />
      </WatchScreen>
    </WatchFrame>
  </View>
);

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchSleepExample };
