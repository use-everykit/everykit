import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchFrame, WatchList, WatchScreen, WatchToggle } from '@everykit/ui';

const WatchToggleExample: FC = () => {
  const [isCinema, setIsCinema] = useState<boolean>(true);
  const [hasTaps, setHasTaps] = useState<boolean>(false);

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchScreen title="Screen">
          <WatchList>
            <WatchToggle
              title="Cinema"
              detail={isCinema ? 'Dark until 23:00' : 'Off'}
              value={isCinema}
              onChange={setIsCinema}
            />
            <WatchToggle title="Tap to wake" value={hasTaps} onChange={setHasTaps} />
          </WatchList>
        </WatchScreen>
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchToggleExample };
