import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchFrame, WatchTicket } from '@everykit/ui';

/** The bars and gaps of a Code 128 barcode, one digit for the width of each. */
const BARS: readonly number[] = Array.from('2112143131211123312212311232213121132331112', Number);

const WatchTicketExample: FC = () => (
  <View style={styles.center}>
    <WatchFrame>
      <WatchTicket code={{ bars: BARS }} title="Row H, seat 7" detail="Doors at 19:30" />
    </WatchFrame>
  </View>
);

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchTicketExample };
