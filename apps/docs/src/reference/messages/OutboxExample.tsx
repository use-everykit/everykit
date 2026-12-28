import { useState, type FC } from 'react';

import { Outbox, type OutboxItem } from '@everykit/ui';

const WAITING: readonly OutboxItem[] = [
  { id: 'photo', title: 'Photo of the leak', detail: '2.4 MB', icon: 'image' },
  { id: 'form', title: 'Inspection form', detail: 'Apartment 12', icon: 'clipboard' },
];

const OutboxExample: FC = () => {
  const [items, setItems] = useState<readonly OutboxItem[]>(WAITING);

  return (
    <Outbox items={items} onRemove={(id) => setItems(items.filter((item) => item.id !== id))} />
  );
};

export { OutboxExample };
