import { useState, type FC } from 'react';

import { Button, Group, ListItem, SwipeRow } from '@everykit/ui';

const MAILS: readonly Readonly<Record<'id' | 'from' | 'subject', string>>[] = [
  { id: 'dentist', from: 'Dr. Okafor', subject: 'Your appointment on Thursday' },
  { id: 'choir', from: 'City choir', subject: 'New songs for the spring concert' },
  { id: 'rent', from: 'Housing office', subject: 'Heating costs for last year' },
];

const SwipeRowExample: FC = () => {
  const [mails, setMails] = useState<typeof MAILS>(MAILS);
  const [open, setOpen] = useState<string | undefined>('dentist');

  const remove = (id: string): void => setMails(mails.filter((mail) => mail.id !== id));

  return (
    <Group>
      {mails.map(({ id, from, subject }) => (
        <SwipeRow
          key={id}
          label={from}
          open={open === id}
          onOpenChange={(isOpen) => setOpen(isOpen ? id : undefined)}
          actions={[
            { label: 'Archive', icon: 'archive', onPress: () => remove(id) },
            { label: 'Delete', icon: 'trash', variant: 'danger', onPress: () => remove(id) },
          ]}
        >
          <ListItem title={from} detail={subject} />
        </SwipeRow>
      ))}
      {mails.length === 0 && (
        <Button variant="secondary" onPress={() => setMails(MAILS)}>
          Bring them back
        </Button>
      )}
    </Group>
  );
};

export { SwipeRowExample };
