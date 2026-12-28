import { type FC } from 'react';

import { OfflineBar, useToast } from '@everykit/ui';

const OfflineBarExample: FC = () => {
  const showToast = useToast();

  return (
    <OfflineBar onRetry={() => showToast('Still no connection')}>
      Offline. Departures are from 8:15.
    </OfflineBar>
  );
};

export { OfflineBarExample };
