import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchDeparture, WatchFrame, WatchScreen, type Departure } from '@everykit/ui';

const DEPARTURES: readonly Departure[] = [
  { id: 're4', time: '17:06', to: 'Lindau', track: '3' },
  { id: 's2', time: '17:11', expected: '17:19', to: 'Seefeld', track: '1' },
  { id: 'ic', time: '17:32', to: 'Altona', track: '7', isCancelled: true },
];

const WatchDepartureExample: FC = () => (
  <View style={styles.center}>
    <WatchFrame>
      <WatchScreen title="Central">
        <WatchDeparture now="16:58" departures={DEPARTURES} />
      </WatchScreen>
    </WatchFrame>
  </View>
);

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchDepartureExample };
