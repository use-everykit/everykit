import { useState, type FC } from 'react';

import { AskButton, Group, ListItem } from '@everykit/ui';

const AskButtonExample: FC = () => {
  const [isBooked, setIsBooked] = useState<boolean>(true);

  return (
    <Group>
      <ListItem
        icon="scooter"
        title="Scooter 4417"
        detail={isBooked ? 'Reserved until 14:30' : 'Free, 3 minutes away'}
      />
      {isBooked ? (
        <AskButton
          danger
          variant="secondary"
          question="Someone else may take it. Give it up?"
          action="Yes, give it up"
          keep="Keep it"
          onConfirm={() => setIsBooked(false)}
        >
          Cancel the reservation
        </AskButton>
      ) : (
        <ListItem icon="refresh" title="Reserve again" onPress={() => setIsBooked(true)} />
      )}
    </Group>
  );
};

export { AskButtonExample };
