import { useState, type FC } from 'react';

import { StorageBar } from '@everykit/ui';

const StorageBarExample: FC = () => {
  const [downloads, setDownloads] = useState<number>(11);

  return (
    <StorageBar
      total={64}
      format={(size) => `${size} GB`}
      parts={[
        { label: 'Photos', size: 23 },
        { label: 'Apps', size: 14 },
        {
          label: 'Downloads',
          size: downloads,
          ...(downloads > 0 && { action: { label: 'Clear', onPress: () => setDownloads(0) } }),
        },
      ]}
    />
  );
};

export { StorageBarExample };
