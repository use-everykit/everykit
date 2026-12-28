import { useState, type FC } from 'react';

import { MoneyField } from '@everykit/ui';

const BALANCE: number = 312.4;

const MoneyFieldExample: FC = () => {
  const [amount, setAmount] = useState<string>('45');

  return (
    <MoneyField
      label="Move to savings"
      value={amount}
      onChange={setAmount}
      currency="EUR"
      max={BALANCE}
      error={Number(amount) > BALANCE ? 'That is more than you have.' : undefined}
      hint="312.40 in your account"
    />
  );
};

export { MoneyFieldExample };
