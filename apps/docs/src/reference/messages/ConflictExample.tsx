import { type FC } from 'react';

import { Conflict, useToast } from '@everykit/ui';

const ConflictExample: FC = () => {
  const showToast = useToast();

  return (
    <Conflict
      mine={{
        title: 'You, 9:42 AM',
        facts: [
          { term: 'Room', detail: 'Studio 2' },
          { term: 'Starts at', detail: '4 PM' },
        ],
      }}
      other={{
        title: 'Henrik, 9:40 AM',
        facts: [
          { term: 'Room', detail: 'Studio 2' },
          { term: 'Starts at', detail: '5:30 PM' },
        ],
      }}
      onKeep={(side) => showToast(side === 'mine' ? 'Rehearsal at 4 PM' : 'Rehearsal at 5:30 PM')}
    >
      Henrik changed the rehearsal while you were offline.
    </Conflict>
  );
};

export { ConflictExample };
