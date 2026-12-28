import { useState, type FC } from 'react';

import { AddStepper, Group, ListItem } from '@everykit/ui';

const AddStepperExample: FC = () => {
  const [apples, setApples] = useState<number>(0);
  const [eggs, setEggs] = useState<number>(2);

  return (
    <Group>
      <ListItem
        icon="apple"
        title="Red apples"
        detail="$3.20 a bag"
        trailing={<AddStepper label="Red apples" value={apples} onChange={setApples} />}
      />
      <ListItem
        icon="egg"
        title="Ten eggs"
        detail="$4.10, 3 left"
        trailing={<AddStepper label="Ten eggs" value={eggs} max={3} onChange={setEggs} />}
      />
    </Group>
  );
};

export { AddStepperExample };
