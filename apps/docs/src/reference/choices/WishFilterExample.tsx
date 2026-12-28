import { useState, type FC } from 'react';

import { WishFilter, type Option, type Wishes } from '@everykit/ui';

type Ingredient = 'beans' | 'cheese' | 'nuts' | 'cilantro';

const INGREDIENTS: readonly Option<Ingredient>[] = [
  { value: 'beans', label: 'Beans' },
  { value: 'cheese', label: 'Cheese' },
  { value: 'nuts', label: 'Nuts' },
  { value: 'cilantro', label: 'Cilantro' },
];

const WishFilterExample: FC = () => {
  const [wishes, setWishes] = useState<Wishes<Ingredient>>({ beans: 'with', nuts: 'without' });

  return (
    <WishFilter label="Ingredients" options={INGREDIENTS} value={wishes} onChange={setWishes} />
  );
};

export { WishFilterExample };
