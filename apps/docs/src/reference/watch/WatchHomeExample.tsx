import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchFrame, WatchHome, type Option } from '@everykit/ui';

type Light = 'desk' | 'stairs' | 'balcony';

const LIGHTS: readonly Option<Light>[] = [
  { value: 'desk', label: 'Desk' },
  { value: 'stairs', label: 'Stairs' },
  { value: 'balcony', label: 'Balcony' },
];

const WatchHomeExample: FC = () => {
  const [lit, setLit] = useState<readonly Light[]>(['desk']);
  const [target, setTarget] = useState<number>(21);

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchHome
          title="Home"
          lights={LIGHTS}
          value={lit}
          onChange={setLit}
          heating={{ target, measured: 19.5, onChange: setTarget }}
        />
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchHomeExample };
