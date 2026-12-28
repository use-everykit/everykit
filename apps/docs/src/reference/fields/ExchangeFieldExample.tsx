import { useState, type FC } from 'react';

import { ExchangeField } from '@everykit/ui';

type Pair = readonly [give: string, get: string];

const EUROS_TO_DOLLARS: number = 1.08;

const ExchangeFieldExample: FC = () => {
  const [pair, setPair] = useState<Pair>(['EUR', 'USD']);
  const [amount, setAmount] = useState<number | undefined>(200);
  const [give, get] = pair;
  const rate = give === 'EUR' ? EUROS_TO_DOLLARS : 1 / EUROS_TO_DOLLARS;

  return (
    <ExchangeField
      label="Exchange money"
      currencies={pair}
      rate={rate}
      value={amount}
      onChange={setAmount}
      onSwap={() => setPair([get, give])}
      hint={`1 ${give} is ${rate.toFixed(4)} ${get}`}
    />
  );
};

export { ExchangeFieldExample };
