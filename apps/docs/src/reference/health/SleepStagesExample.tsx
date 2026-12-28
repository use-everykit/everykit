import { type FC } from 'react';

import { SleepStages, type SleepSpan } from '@everykit/ui';

const NIGHT: readonly SleepSpan[] = [
  { stage: 'light', minutes: 30 },
  { stage: 'deep', minutes: 65 },
  { stage: 'light', minutes: 35 },
  { stage: 'dreams', minutes: 15 },
  { stage: 'light', minutes: 50 },
  { stage: 'deep', minutes: 35 },
  { stage: 'awake', minutes: 12 },
  { stage: 'light', minutes: 45 },
  { stage: 'dreams', minutes: 40 },
  { stage: 'light', minutes: 55 },
  { stage: 'awake', minutes: 8 },
  { stage: 'dreams', minutes: 45 },
];

const SleepStagesExample: FC = () => <SleepStages from="22:50" stages={NIGHT} />;

export { SleepStagesExample };
