import { useState, type FC } from 'react';

import { StoryRow, useToast, type StoryPerson } from '@everykit/ui';

const PEOPLE: readonly StoryPerson[] = [
  { id: 'aylin', name: 'Aylin', variant: 'accent', count: 3, seen: 1 },
  { id: 'jonas', name: 'Jonas', count: 1, seen: 0 },
  { id: 'chipo', name: 'Chipo', variant: 'primary', count: 5, seen: 2 },
  { id: 'elio', name: 'Elio', count: 2, seen: 2 },
];

const StoryRowExample: FC = () => {
  const showToast = useToast();
  const [people, setPeople] = useState<readonly StoryPerson[]>(PEOPLE);

  const watch = (id: string): void =>
    setPeople(
      people.map((person) =>
        person.id === id ? { ...person, seen: Math.min(person.count, person.seen + 1) } : person,
      ),
    );

  return (
    <StoryRow
      people={people}
      onPress={watch}
      add={{ label: 'Add yours', onPress: () => showToast('Opens the camera') }}
    />
  );
};

export { StoryRowExample };
