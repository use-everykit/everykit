import { useState, type FC } from 'react';

import { Group, ListItem, LoadFailed } from '@everykit/ui';

const LoadFailedExample: FC = () => {
  const [hasFailed, setHasFailed] = useState<boolean>(true);

  return (
    <Group>
      <ListItem icon="bank" title="Checking account" detail="$2,184.60" />
      {hasFailed ? (
        <LoadFailed onRetry={() => setHasFailed(false)}>Savings did not load</LoadFailed>
      ) : (
        <ListItem icon="safe" title="Savings" detail="$9,350.00" />
      )}
      <ListItem icon="card" title="Credit card" detail="$312.45 due on March 3" />
    </Group>
  );
};

export { LoadFailedExample };
