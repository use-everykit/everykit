import { type FC } from 'react';

import { CategoryBars } from '@everykit/ui';

const CategoryBarsExample: FC = () => (
  <CategoryBars
    format={(amount) => `$${amount}`}
    items={[
      { label: 'Groceries', icon: 'cart', amount: 364, limit: 480 },
      { label: 'Restaurants', icon: 'fork-knife', amount: 215, limit: 160 },
      { label: 'Fuel', icon: 'fuel', amount: 92, limit: 120 },
    ]}
  />
);

export { CategoryBarsExample };
