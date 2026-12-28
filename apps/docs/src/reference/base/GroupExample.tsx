import { useState, type FC } from 'react';

import { Button, Group, ListItem } from '@everykit/ui';

const GroupExample: FC = () => {
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isLarge, setIsLarge] = useState<boolean>(false);

  return (
    <Group>
      <ListItem
        icon="box"
        title={isLarge ? 'Large vegetable box' : 'Small vegetable box'}
        detail="Every Thursday, 18 to 20"
      />
      <ListItem icon="pin" title="42 Orchard Lane" detail="Leave it at the back door" />
      <Group direction="row" equal>
        <Button variant="secondary" onPress={() => setIsPaused(!isPaused)}>
          {isPaused ? 'Resume' : 'Pause'}
        </Button>
        <Button disabled={isPaused} onPress={() => setIsLarge(!isLarge)}>
          Change size
        </Button>
      </Group>
    </Group>
  );
};

export { GroupExample };
