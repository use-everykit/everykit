import { useState, type FC } from 'react';

import { EventPass, type EventTicket } from '@everykit/ui';

/** The bars and gaps of two Code 128 barcodes, one digit for the width of each. */
const TICKETS: readonly EventTicket[] = [
  {
    id: 'left',
    place: 'Balcony, seat 31',
    code: { bars: Array.from('2112143131211123312212311232213121132331112', Number) },
  },
  {
    id: 'right',
    place: 'Balcony, seat 32',
    code: { bars: Array.from('2112142113131313212132123112221112242331112', Number) },
  },
];

const EventPassExample: FC = () => {
  const [shown, setShown] = useState<number>(0);

  return (
    <EventPass
      title="Night of Short Films"
      detail="Saturday, June 12, doors at 20:00"
      tickets={TICKETS}
      value={shown}
      onChange={setShown}
    />
  );
};

export { EventPassExample };
