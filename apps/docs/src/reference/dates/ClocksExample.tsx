import { type FC } from 'react';

import { Clocks } from '@everykit/ui';

const ClocksExample: FC = () => (
  <Clocks
    home="Europe/Berlin"
    now={Date.UTC(2027, 0, 14, 15, 20)}
    places={[
      { id: 'denver', name: 'Denver', detail: 'Rosa and the kids', timeZone: 'America/Denver' },
      { id: 'accra', name: 'Accra', detail: 'Support team', timeZone: 'Africa/Accra' },
      { id: 'pune', name: 'Pune', detail: 'Developers', timeZone: 'Asia/Kolkata' },
      { id: 'auckland', name: 'Auckland', timeZone: 'Pacific/Auckland' },
    ]}
  />
);

export { ClocksExample };
