import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, WatchFace, WatchFrame } from '@everykit/ui';

const WatchFaceExample: FC = () => {
  const [hasHands, setHasHands] = useState<boolean>(true);

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchFace
          variant={hasHands ? 'hands' : 'digits'}
          now={new Date(2027, 4, 11, 12, 6).getTime()}
          rings={[
            { text: '7.4k', label: '7,400 steps', share: 0.74 },
            { text: '61%', label: 'Battery at 61%', share: 0.61 },
          ]}
          line="Dentist 14:30"
        />
      </WatchFrame>
      <Button variant="secondary" size="small" onPress={() => setHasHands(!hasHands)}>
        {hasHands ? 'Show digits' : 'Show hands'}
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center', gap: 16 },
});

export { WatchFaceExample };
