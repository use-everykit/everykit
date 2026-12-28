import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchButton, WatchFrame, WatchList, WatchScreen } from '@everykit/ui';

const WatchButtonExample: FC = () => {
  const [isUnlocking, setIsUnlocking] = useState<boolean>(false);

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchScreen title="Bike 2281">
          <WatchList>
            <WatchButton icon="unlock" busy={isUnlocking} onPress={() => setIsUnlocking(true)}>
              {isUnlocking ? 'Unlocking' : 'Unlock'}
            </WatchButton>
            <WatchButton
              variant="secondary"
              disabled={!isUnlocking}
              onPress={() => setIsUnlocking(false)}
            >
              Cancel
            </WatchButton>
          </WatchList>
        </WatchScreen>
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchButtonExample };
