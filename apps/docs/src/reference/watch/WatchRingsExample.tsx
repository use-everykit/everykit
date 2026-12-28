import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchButton, WatchFrame, WatchRings, WatchScreen } from '@everykit/ui';

const WatchRingsExample: FC = () => {
  const [glasses, setGlasses] = useState<number>(4);

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchScreen>
          <WatchRings
            goals={[
              {
                label: 'Steps',
                icon: 'footprints',
                value: 6100,
                goal: 9000,
                text: '6,100 of 9,000',
              },
              { label: 'Water', icon: 'glass', value: glasses, goal: 8, text: `${glasses} of 8` },
            ]}
          />
          <WatchButton
            variant="secondary"
            icon="plus"
            disabled={glasses === 8}
            onPress={() => setGlasses(glasses + 1)}
          >
            One glass
          </WatchButton>
        </WatchScreen>
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchRingsExample };
