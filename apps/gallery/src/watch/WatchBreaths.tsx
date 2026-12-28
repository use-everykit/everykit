import { useState, type FC } from 'react';
import { Vibration } from 'react-native';

import { WatchBreathing, type RunningTime } from '@everykit/ui';

import { type WatchPageProps } from './types';

const WatchBreaths: FC<WatchPageProps> = ({ onBack }) => {
  const [time, setTime] = useState<RunningTime>({ passed: 0 });

  return (
    <WatchBreathing
      pace={{ in: 4, hold: 2, out: 6 }}
      count={5}
      value={time}
      onChange={setTime}
      onStep={(step) => Vibration.vibrate(step === 'in' ? 120 : 60)}
      onBack={onBack}
    />
  );
};

export { WatchBreaths };
