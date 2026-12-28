import { type FC } from 'react';

import { SplitBar } from '@everykit/ui';

const SplitBarExample: FC = () => (
  <SplitBar
    label="How people get to work"
    parts={[
      { label: 'By bike', value: 34 },
      { label: 'By train or bus', value: 27 },
      { label: 'By car', value: 21 },
      { label: 'On foot', value: 6 },
    ]}
  />
);

export { SplitBarExample };
