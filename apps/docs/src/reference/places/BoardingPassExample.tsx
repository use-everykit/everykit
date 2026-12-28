import { useState, type FC } from 'react';

import { BoardingPass } from '@everykit/ui';

/** The bars and gaps of a Code 128 barcode, one digit for the width of each. */
const BARS: readonly number[] = Array.from(
  '2112142131132311312232112232111231222212311214212331112',
  Number,
);

const BoardingPassExample: FC = () => {
  const [inWallet, setInWallet] = useState<boolean>(false);

  return (
    <BoardingPass
      airline="Skarv Air"
      flight="SR 2204"
      from={{ code: 'BGO', city: 'Bergen', time: '07:20' }}
      to={{ code: 'EDI', city: 'Edinburgh', time: '07:55' }}
      minutes={95}
      facts={[
        { term: 'Gate', detail: 'C7' },
        { term: 'Boards', detail: '6:45 AM' },
        { term: 'Seat', detail: '21A' },
      ]}
      passenger="Marit Solheim"
      code={{ bars: BARS }}
      inWallet={inWallet}
      onAddToWallet={() => setInWallet(true)}
    />
  );
};

export { BoardingPassExample };
