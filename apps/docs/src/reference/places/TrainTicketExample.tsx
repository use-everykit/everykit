import { type FC } from 'react';

import { TrainTicket } from '@everykit/ui';

const TrainTicketExample: FC = () => (
  <TrainTicket
    from="Lyon"
    to="Turin"
    day="2027-05-21"
    departs="09:32"
    arrives="13:48"
    detail="Change in Chambéry"
    facts={[
      { term: 'Coach', detail: '14' },
      { term: 'Seat', detail: '63' },
    ]}
    note="Aisle"
  />
);

export { TrainTicketExample };
