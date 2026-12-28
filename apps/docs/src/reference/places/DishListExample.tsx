import { useState, type FC } from 'react';

import { DishList, type DishSection } from '@everykit/ui';

const SECTIONS: readonly DishSection[] = [
  {
    title: 'Small plates',
    dishes: [
      { id: 'olives', name: 'Warm olives', detail: 'Orange, fennel seed', price: 5 },
      { id: 'beets', name: 'Roast beets', detail: 'Contains walnuts', price: 8.5 },
    ],
  },
  {
    title: 'From the oven',
    dishes: [
      { id: 'lasagna', name: 'Mushroom lasagna', price: 16 },
      { id: 'trout', name: 'Whole trout', price: 21, isSoldOut: true },
    ],
  },
];

const DishListExample: FC = () => {
  const [order, setOrder] = useState<Readonly<Record<string, number>>>({ olives: 2 });

  return <DishList sections={SECTIONS} currency="EUR" value={order} onChange={setOrder} />;
};

export { DishListExample };
