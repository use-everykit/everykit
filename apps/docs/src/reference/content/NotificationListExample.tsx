import { useState, type FC } from 'react';

import { NotificationList, type NotificationItem } from '@everykit/ui';

const NotificationListExample: FC = () => {
  const [unread, setUnread] = useState<readonly string[]>(['invite', 'review']);

  const items: readonly NotificationItem[] = [
    {
      id: 'invite',
      icon: 'calendar',
      title: 'Karim invited you',
      detail: 'Street party, June 12',
      unread: unread.includes('invite'),
    },
    {
      id: 'review',
      icon: 'star',
      title: 'New review',
      detail: 'Five stars for the blue mug',
      unread: unread.includes('review'),
    },
    { id: 'payout', icon: 'bank', title: 'Payout sent', detail: '$184.20', unread: false },
  ];

  return (
    <NotificationList
      title="Today"
      items={items}
      onPress={(id) => setUnread(unread.filter((other) => other !== id))}
      onReadAll={() => setUnread([])}
    />
  );
};

export { NotificationListExample };
