import { type FC } from 'react';

import { Maintenance, useToast } from '@everykit/ui';

const MaintenanceExample: FC = () => {
  const showToast = useToast();

  return (
    <Maintenance
      title="Back at 6 AM"
      steps={[
        { id: 'backup', title: 'Backup made', time: '2:10 AM' },
        { id: 'move', title: 'Moving to new servers', detail: 'You cannot sign in right now' },
        { id: 'open', title: 'Open again', time: '6 AM' },
      ]}
      current="move"
      text="Cards and ATMs work as usual."
      action={{ label: 'Tell me when it is done', onPress: () => showToast('We will text you') }}
    />
  );
};

export { MaintenanceExample };
