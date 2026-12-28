import { useState, type FC } from 'react';

import { Shares, type Share } from '@everykit/ui';

type Pot = 'rent' | 'food' | 'savings';

const POTS: readonly Share<Pot>[] = [
  { value: 'rent', label: 'Rent', amount: 480, color: 'primary', locked: true },
  { value: 'food', label: 'Food', amount: 270, color: 'good' },
  { value: 'savings', label: 'Savings', amount: 200, color: 'accent' },
];

const SharesExample: FC = () => {
  const [pots, setPots] = useState<readonly Share<Pot>[]>(POTS);

  return (
    <Shares
      label="Monthly budget"
      shares={pots}
      format={(amount) => `$${amount}`}
      onChange={setPots}
    />
  );
};

export { SharesExample };
