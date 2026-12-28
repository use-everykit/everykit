import { type FC } from 'react';

import { Avatar, Group, ListItem, Tag, useToast } from '@everykit/ui';

const ListItemExample: FC = () => {
  const showToast = useToast();

  return (
    <Group>
      <ListItem
        icon="bell"
        title="Notifications"
        detail="Replies and mentions"
        onPress={() => showToast('Opens the notifications')}
      />
      <ListItem
        icon="cloud"
        title="Backup"
        detail="Last one on Monday"
        trailing={<Tag tone="warn">Paused</Tag>}
        onPress={() => showToast('Opens the backup')}
      />
      <ListItem
        leading={<Avatar name="Lena Fischer" />}
        title="Lena Fischer"
        detail="Family plan"
      />
    </Group>
  );
};

export { ListItemExample };
