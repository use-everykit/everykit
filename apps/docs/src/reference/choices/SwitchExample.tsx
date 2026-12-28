import { useState, type FC } from 'react';
import { View } from 'react-native';

import { Switch } from '@everykit/ui';

const SwitchExample: FC = () => {
  const [isTracking, setIsTracking] = useState<boolean>(true);
  const [isPrecise, setIsPrecise] = useState<boolean>(false);

  return (
    <View>
      <Switch value={isTracking} onChange={setIsTracking}>
        Record my runs
      </Switch>
      <Switch value={isPrecise} onChange={setIsPrecise} disabled={!isTracking}>
        Exact location, uses more battery
      </Switch>
    </View>
  );
};

export { SwitchExample };
