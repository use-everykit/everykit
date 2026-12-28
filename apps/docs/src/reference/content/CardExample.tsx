import { useState, type FC } from 'react';

import { Button, Card, Text } from '@everykit/ui';

const CardExample: FC = () => {
  const [isGoing, setIsGoing] = useState<boolean>(false);

  return (
    <Card>
      <Text variant="heading">Seed swap</Text>
      <Text>
        Saturday at 10:00 in the garden behind the library. Bring what you have left over.
      </Text>
      <Text variant="small" color="muted">
        {isGoing ? 'You and 14 others are going' : '14 people are going'}
      </Text>
      <Button variant={isGoing ? 'secondary' : 'primary'} onPress={() => setIsGoing(!isGoing)}>
        {isGoing ? 'Cancel' : 'Join'}
      </Button>
    </Card>
  );
};

export { CardExample };
