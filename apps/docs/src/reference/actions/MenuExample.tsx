import { useState, type FC } from 'react';

import { Button, Menu, useToast, type MenuItem } from '@everykit/ui';

type Order = 'Newest first' | 'Oldest first' | 'By name';

const ORDERS: readonly Order[] = ['Newest first', 'Oldest first', 'By name'];

const MenuExample: FC = () => {
  const showToast = useToast();
  const [order, setOrder] = useState<Order>('Newest first');

  const items: readonly MenuItem[] = [
    { label: 'Rename', icon: 'edit', onPress: () => showToast('Renamed') },
    {
      label: 'Sort',
      icon: 'sort',
      items: ORDERS.map((label) => ({
        label,
        selected: label === order,
        onPress: () => setOrder(label),
      })),
    },
    { label: 'Share', icon: 'share', disabled: true, onPress: () => showToast('Shared') },
    { label: 'Delete', icon: 'trash', danger: true, onPress: () => showToast('Album deleted') },
  ];

  return (
    <Menu label="Album" items={items}>
      {(trigger) => (
        <Button {...trigger} variant="secondary" trailingIcon="down">
          {`Album, ${order.toLowerCase()}`}
        </Button>
      )}
    </Menu>
  );
};

export { MenuExample };
