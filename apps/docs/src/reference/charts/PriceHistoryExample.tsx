import { useState, type FC } from 'react';

import { PriceHistory, type DayPrice } from '@everykit/ui';

const PRICES: readonly DayPrice[] = [
  { day: '2026-10-26', price: 239 },
  { day: '2026-11-02', price: 249 },
  { day: '2026-11-09', price: 249 },
  { day: '2026-11-16', price: 229 },
  { day: '2026-11-23', price: 189 },
  { day: '2026-11-30', price: 235 },
  { day: '2026-12-07', price: 235 },
  { day: '2026-12-14', price: 219 },
  { day: '2026-12-21', price: 205 },
];

const PriceHistoryExample: FC = () => {
  const [week, setWeek] = useState<number>(4);

  return (
    <PriceHistory
      name="Coffee grinder"
      currency="USD"
      prices={PRICES}
      value={week}
      onChange={setWeek}
      min={150}
      max={250}
    />
  );
};

export { PriceHistoryExample };
