import { useState, type FC } from 'react';

import { BillSplit, type BillDish, type Diner, type WhoHadWhat } from '@everykit/ui';

const PEOPLE: readonly Diner[] = [
  { id: 'maya', name: 'Maya' },
  { id: 'oscar', name: 'Oscar' },
  { id: 'lin', name: 'Lin' },
];
const DISHES: readonly BillDish[] = [
  { id: 'dumplings', name: 'Dumplings', price: 9.5 },
  { id: 'noodles', name: 'Fried noodles', price: 13 },
  { id: 'duck', name: 'Roast duck', price: 21.8 },
  { id: 'tea', name: 'Pot of tea', price: 6 },
];

const BillSplitExample: FC = () => {
  const [shares, setShares] = useState<WhoHadWhat>({
    dumplings: ['maya', 'oscar', 'lin'],
    noodles: ['maya'],
    duck: ['oscar', 'lin'],
  });

  return (
    <BillSplit people={PEOPLE} dishes={DISHES} currency="USD" value={shares} onChange={setShares} />
  );
};

export { BillSplitExample };
