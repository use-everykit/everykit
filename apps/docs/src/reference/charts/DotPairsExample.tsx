import { type FC } from 'react';

import { DotPairs } from '@everykit/ui';

const DotPairsExample: FC = () => (
  <DotPairs
    title="Homes with solar panels"
    names={{ from: '2020', to: '2026' }}
    max={60}
    format={(share) => `${share}%`}
    pairs={[
      { label: 'Riverside', from: 12, to: 41 },
      { label: 'Mill Hill', from: 19, to: 52 },
      { label: 'Old harbor', from: 8, to: 17 },
      { label: 'Station quarter', from: 15, to: 11 },
    ]}
  />
);

export { DotPairsExample };
