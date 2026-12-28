import { useState, type FC } from 'react';

import { Button, Group } from '@everykit/ui';

const ButtonExample: FC = () => {
  const [isSaved, setIsSaved] = useState<boolean>(false);

  return (
    <Group direction="row" equal>
      <Button variant="secondary" disabled={!isSaved} onPress={() => setIsSaved(false)}>
        Undo
      </Button>
      <Button icon={isSaved ? 'check' : 'download'} onPress={() => setIsSaved(true)}>
        {isSaved ? 'Saved' : 'Save'}
      </Button>
    </Group>
  );
};

export { ButtonExample };
