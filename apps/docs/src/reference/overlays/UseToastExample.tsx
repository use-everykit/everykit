import { useState, type FC } from 'react';

import { Group, IconButton, ListItem, useToast } from '@everykit/ui';

const FIRST_ITEMS: readonly string[] = ['Oat milk', 'Tomatoes', 'Light bulbs'];

const UseToastExample: FC = () => {
  const showToast = useToast();
  const [items, setItems] = useState<readonly string[]>(FIRST_ITEMS);

  const remove = (name: string): void => {
    setItems(items.filter((item) => item !== name));
    showToast(`${name} removed`, { action: 'Undo', onAction: () => setItems(items) });
  };

  return (
    <Group>
      {items.map((name) => (
        <ListItem
          key={name}
          title={name}
          trailing={
            <IconButton
              icon="trash"
              label={`Remove ${name}`}
              size="small"
              onPress={() => remove(name)}
            />
          }
        />
      ))}
      <ListItem
        icon="copy"
        title="Copy the list"
        onPress={() => showToast('List copied', { icon: 'check', tone: 'good' })}
      />
    </Group>
  );
};

export { UseToastExample };
