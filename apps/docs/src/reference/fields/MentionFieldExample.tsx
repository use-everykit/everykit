import { useState, type FC } from 'react';

import { Avatar, MentionField, type MentionPerson } from '@everykit/ui';

const TEAM: readonly MentionPerson[] = [
  { id: 'amara', name: 'Amara Diallo', detail: 'Design' },
  { id: 'anton', name: 'Anton Weber', detail: 'Android' },
  { id: 'keiko', name: 'Keiko Mori', detail: 'Support' },
  { id: 'andre', name: 'André Lopes', detail: 'Payments' },
];

const MentionFieldExample: FC = () => {
  const [comment, setComment] = useState<string>('The new icons are in. Can you check them, @a');

  return (
    <MentionField
      label="Comment"
      value={comment}
      onChange={setComment}
      people={TEAM.map((person) => ({
        ...person,
        leading: <Avatar name={person.name} size="small" />,
      }))}
    />
  );
};

export { MentionFieldExample };
