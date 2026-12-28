import { useState, type FC } from 'react';

import { Group, ListItem, Panes, Text } from '@everykit/ui';

const NOTES = [
  { id: 'boiler', title: 'Boiler', place: 'Apartment 2', text: 'Loses pressure every few days.' },
  { id: 'gutter', title: 'Gutter', place: 'North side', text: 'Drips on the bike shed.' },
  {
    id: 'intercom',
    title: 'Intercom',
    place: 'Apartment 5',
    text: 'Rings, but there is no sound.',
  },
] as const;

const PanesExample: FC = () => {
  const [openId, setOpenId] = useState<string>();
  const note = NOTES.find(({ id }) => id === openId);

  return (
    <Panes
      title="Repairs"
      collapseBelow={500}
      onBack={() => setOpenId(undefined)}
      list={
        <Group>
          {NOTES.map(({ id, title, place }) => (
            <ListItem key={id} title={title} detail={place} onPress={() => setOpenId(id)} />
          ))}
        </Group>
      }
      detail={
        note && (
          <>
            <Text variant="title">{note.title}</Text>
            <Text>{note.text}</Text>
          </>
        )
      }
      empty={<Text color="muted">Pick a repair from the list.</Text>}
    />
  );
};

export { PanesExample };
