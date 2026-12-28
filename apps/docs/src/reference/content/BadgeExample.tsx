import { useState, type FC } from 'react';

import { Badge, Group, ListItem } from '@everykit/ui';

const BadgeExample: FC = () => {
  const [unread, setUnread] = useState<number>(128);

  return (
    <Group>
      <ListItem
        icon="mail"
        title="Inbox"
        trailing={unread > 0 && <Badge count={unread} label={`${unread} unread messages`} />}
        onPress={() => setUnread(0)}
      />
      <ListItem icon="edit" title="Drafts" trailing={<Badge count={3} label="3 drafts" />} />
      <ListItem icon="archive" title="Archive" />
    </Group>
  );
};

export { BadgeExample };
