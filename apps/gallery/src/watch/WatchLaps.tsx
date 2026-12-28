import { useState, type FC } from 'react';

import { WatchStopwatch, type StopwatchTime } from '@everykit/ui';

import { type WatchPageProps } from './types';

const WatchLaps: FC<WatchPageProps> = ({ onBack }) => {
  const [time, setTime] = useState<StopwatchTime>({ passed: 0, laps: [] });

  return <WatchStopwatch value={time} onChange={setTime} onBack={onBack} />;
};

export { WatchLaps };
