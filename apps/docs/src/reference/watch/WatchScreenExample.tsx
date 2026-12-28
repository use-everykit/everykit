import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchButton, WatchFrame, WatchList, WatchRow, WatchScreen } from '@everykit/ui';

const WatchScreenExample: FC = () => {
  const [isWatering, setIsWatering] = useState<boolean>(false);

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchScreen showsTime title="Greenhouse">
          <WatchList>
            <WatchRow icon="thermometer" title="Air" value="24°" />
            <WatchRow icon="drop" title="Soil" value={isWatering ? 'Wet' : 'Dry'} />
            <WatchRow icon="window" title="Roof" value="Open" />
          </WatchList>
          <WatchButton onPress={() => setIsWatering(!isWatering)}>
            {isWatering ? 'Stop the water' : 'Water now'}
          </WatchButton>
        </WatchScreen>
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchScreenExample };
