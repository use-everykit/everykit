import { useState, type FC } from 'react';

import { DeviceList, type Device } from '@everykit/ui';

const OTHERS: readonly Device[] = [
  { id: 'laptop', name: 'Work laptop', detail: 'Rotterdam, 2 hours ago', icon: 'laptop' },
  { id: 'tablet', name: 'Kitchen tablet', detail: 'Rotterdam, last Sunday', icon: 'tablet' },
  { id: 'tv', name: 'Living room TV', detail: 'Rotterdam, May 4', icon: 'tv' },
];

const DeviceListExample: FC = () => {
  const [others, setOthers] = useState<readonly Device[]>(OTHERS);

  return (
    <DeviceList
      current={{ id: 'phone', name: 'This phone', detail: 'In use now', icon: 'phone-device' }}
      others={others}
      onSignOut={(id) => setOthers(others.filter((device) => device.id !== id))}
      onSignOutOthers={() => setOthers([])}
    />
  );
};

export { DeviceListExample };
