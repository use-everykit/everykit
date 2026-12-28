import { useState, type FC } from 'react';

import { Card, Header, Text } from '@everykit/ui';

const HeaderExample: FC = () => {
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('Bakes for 40 minutes, serves six.');

  return (
    <Card>
      <Header
        title="Plum cake"
        onBack={() => setMessage('Back to all recipes.')}
        actions={[
          {
            icon: 'share',
            label: 'Share',
            onPress: () => setMessage('The link to the recipe is copied.'),
          },
          {
            icon: isSaved ? 'check' : 'bookmark',
            label: isSaved ? 'Remove from saved' : 'Save',
            onPress: () => setIsSaved(!isSaved),
          },
        ]}
      />
      <Text color="muted">{message}</Text>
    </Card>
  );
};

export { HeaderExample };
