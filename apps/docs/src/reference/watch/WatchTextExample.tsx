import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchFrame, WatchScreen, WatchText } from '@everykit/ui';

const WatchTextExample: FC = () => (
  <View style={styles.center}>
    <WatchFrame>
      <WatchScreen>
        <View style={styles.center}>
          <WatchText variant="small" color="muted">
            Last bus
          </WatchText>
          <WatchText variant="display">23:52</WatchText>
          <WatchText variant="title">Line 7</WatchText>
          <WatchText>from Mill Bridge</WatchText>
        </View>
      </WatchScreen>
    </WatchFrame>
  </View>
);

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchTextExample };
