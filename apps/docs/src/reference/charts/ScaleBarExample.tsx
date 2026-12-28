import { type FC } from 'react';

import { ScaleBar } from '@everykit/ui';

const ScaleBarExample: FC = () => (
  <ScaleBar
    label="Air quality index"
    value={64}
    bands={[
      { label: 'Good', until: 50, tone: 'good', icon: 'check' },
      { label: 'Moderate', until: 100, tone: 'warn', icon: 'info' },
      { label: 'Unhealthy', until: 200, tone: 'bad', icon: 'warn' },
    ]}
  />
);

export { ScaleBarExample };
