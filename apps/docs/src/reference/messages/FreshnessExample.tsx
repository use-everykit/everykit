import { useState, type FC } from 'react';

import { Freshness, Group, ListItem } from '@everykit/ui';

const FreshnessExample: FC = () => {
  const [isFresh, setIsFresh] = useState<boolean>(false);

  return (
    <Group>
      <Freshness {...(!isFresh && { onRefresh: () => setIsFresh(true) })}>
        {isFresh ? 'Updated just now' : 'Updated yesterday at 6 PM'}
      </Freshness>
      <ListItem icon="snow" title="Kleine Scheidegg" detail="Snow depth 84 cm" />
      <ListItem icon="wind" title="Wind at the top" detail="35 km/h from the west" />
    </Group>
  );
};

export { FreshnessExample };
