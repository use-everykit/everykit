import { type FC } from 'react';

import { Funnel } from '@everykit/ui';

const FunnelExample: FC = () => (
  <Funnel
    steps={[
      { label: 'Opened the shop', count: 2360 },
      { label: 'Put something in the cart', count: 914 },
      { label: 'Started the checkout', count: 507 },
      { label: 'Paid', count: 438 },
    ]}
  />
);

export { FunnelExample };
