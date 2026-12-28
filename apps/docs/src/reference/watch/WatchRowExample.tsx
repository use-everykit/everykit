import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchFrame, WatchList, WatchRow, WatchScreen } from '@everykit/ui';

const WatchRowExample: FC = () => {
  const [hasPassport, setHasPassport] = useState<boolean>(true);
  const [hasCharger, setHasCharger] = useState<boolean>(false);

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchScreen title="Porto">
          <WatchList>
            <WatchRow icon="plane" title="Flight" detail="Gate B14" value="09:40" />
            <WatchRow
              title="Passport"
              checked={hasPassport}
              onPress={() => setHasPassport(!hasPassport)}
            />
            <WatchRow
              title="Charger"
              detail="In the kitchen"
              checked={hasCharger}
              onPress={() => setHasCharger(!hasCharger)}
            />
          </WatchList>
        </WatchScreen>
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchRowExample };
