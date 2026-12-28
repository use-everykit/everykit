import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, WatchFrame, WatchList, WatchRow, WatchScreen } from '@everykit/ui';

const WatchFrameExample: FC = () => {
  const [isRound, setIsRound] = useState<boolean>(true);

  return (
    <View style={styles.center}>
      <WatchFrame size={208} round={isRound}>
        <WatchScreen title="Pool">
          <WatchList>
            <WatchRow icon="user" title="Lane 4" value="Free" />
            <WatchRow icon="thermometer" title="Water" value="27°" />
          </WatchList>
        </WatchScreen>
      </WatchFrame>
      <Button variant="secondary" size="small" onPress={() => setIsRound(!isRound)}>
        {isRound ? 'Make it square' : 'Make it round'}
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center', gap: 16 },
});

export { WatchFrameExample };
