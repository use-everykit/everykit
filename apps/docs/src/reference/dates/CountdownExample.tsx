import { type FC } from 'react';

import { Countdown, Notice } from '@everykit/ui';

const CountdownExample: FC = () => (
  <Countdown
    to="2027-07-09"
    today="2027-06-21"
    label={(days) =>
      days === 1 ? 'day until the ferry to Naxos' : 'days until the ferry to Naxos'
    }
    detail="Friday, July 9, 7:25 AM from Piraeus"
  >
    <Notice icon="ticket">Tickets are in your mail.</Notice>
  </Countdown>
);

export { CountdownExample };
