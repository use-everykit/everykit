import { type FC } from 'react';

import { WatchScreen, WatchSleep, type SleepSpan } from '@everykit/ui';

import { type WatchPageProps } from './types';

const NIGHT: readonly SleepSpan[] = [
  { stage: 'light', minutes: 24 },
  { stage: 'deep', minutes: 58 },
  { stage: 'light', minutes: 42 },
  { stage: 'dreams', minutes: 21 },
  { stage: 'awake', minutes: 9 },
  { stage: 'light', minutes: 51 },
  { stage: 'deep', minutes: 37 },
  { stage: 'light', minutes: 63 },
  { stage: 'dreams', minutes: 46 },
  { stage: 'awake', minutes: 4 },
  { stage: 'light', minutes: 38 },
  { stage: 'dreams', minutes: 32 },
];

const WatchNight: FC<WatchPageProps> = ({ onBack }) => (
  <WatchScreen showsTime onBack={onBack}>
    <WatchSleep from="23:20" stages={NIGHT} />
  </WatchScreen>
);

export { WatchNight };
