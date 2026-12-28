import { useState, type FC } from 'react';

import { SharedCosts, type Balance } from '@everykit/ui';

const SharedCostsExample: FC = () => {
  const [isPaid, setIsPaid] = useState<boolean>(false);

  const balances: readonly Balance[] = [
    {
      id: 'femi',
      person: { name: 'Femi', variant: 'accent' },
      detail: 'Half of the groceries',
      amount: 38.2,
    },
    {
      id: 'astrid',
      person: { name: 'Astrid', variant: 'primary' },
      detail: 'Your share of the van',
      amount: -54,
      settled: isPaid,
    },
  ];

  return (
    <SharedCosts
      title="Weekend at the lake"
      detail="€412 spent by three people"
      currency="EUR"
      balances={balances}
      onSettle={() => setIsPaid(true)}
    />
  );
};

export { SharedCostsExample };
