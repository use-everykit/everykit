import { type FC } from 'react';

import { Group, ListItem, Tag } from '@everykit/ui';

const TagExample: FC = () => (
  <Group>
    <ListItem
      title="Order 4417"
      detail="Two lamps"
      trailing={
        <Tag tone="good" icon="check">
          Delivered
        </Tag>
      }
    />
    <ListItem title="Order 4421" detail="Desk chair" trailing={<Tag tone="note">On its way</Tag>} />
    <ListItem title="Order 4423" detail="Bookshelf" trailing={<Tag tone="warn">Late</Tag>} />
    <ListItem title="Order 4398" detail="Rug" trailing={<Tag>Returned</Tag>} />
  </Group>
);

export { TagExample };
