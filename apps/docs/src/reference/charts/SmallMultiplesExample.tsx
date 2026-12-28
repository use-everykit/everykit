import { type FC } from 'react';

import { SmallMultiples } from '@everykit/ui';

const SmallMultiplesExample: FC = () => (
  <SmallMultiples
    format={(rides) => `${rides} rides`}
    charts={[
      { label: 'Harbor', values: [12, 38, 44, 29, 31, 52, 47] },
      { label: 'Old town', values: [22, 61, 70, 58, 66, 93, 81] },
      { label: 'University', values: [18, 84, 88, 79, 72, 25, 14] },
      { label: 'Station', values: [40, 96, 102, 91, 99, 64, 51] },
      { label: 'Hospital', values: [21, 33, 35, 30, 34, 28, 24] },
      { label: 'Zoo', values: [6, 8, 9, 11, 17, 58, 63] },
    ]}
  />
);

export { SmallMultiplesExample };
