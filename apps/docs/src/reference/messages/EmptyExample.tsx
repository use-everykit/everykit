import { useState, type FC } from 'react';

import { Empty, Group, ListItem } from '@everykit/ui';

const EmptyExample: FC = () => {
  const [hasList, setHasList] = useState<boolean>(false);

  if (hasList) {
    return (
      <Group>
        <ListItem icon="list-checks" title="Weekend groceries" detail="Nothing on it yet" />
      </Group>
    );
  }

  return (
    <Empty
      icon="cart"
      title="No shopping lists"
      text="Make one and share it with the people you live with."
      action={{ label: 'New list', icon: 'plus', onPress: () => setHasList(true) }}
    />
  );
};

export { EmptyExample };
