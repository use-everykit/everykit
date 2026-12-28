import { useState, type FC } from 'react';

import { StorageFull, type StoredThing } from '@everykit/ui';

type Kind = 'videos' | 'podcasts' | 'maps';

const THINGS: readonly StoredThing<Kind>[] = [
  { value: 'videos', label: 'Videos you have seen', detail: '14 files', size: 12 },
  { value: 'podcasts', label: 'Podcast episodes', detail: '38 episodes', size: 5 },
  { value: 'maps', label: 'Offline maps', detail: 'Portugal and Spain', size: 3 },
];

const sizeOf = (things: readonly StoredThing<Kind>[]): number =>
  things.reduce((sum, { size }) => sum + size, 0);

const StorageFullExample: FC = () => {
  const [things, setThings] = useState<readonly StoredThing<Kind>[]>(THINGS);
  const [chosen, setChosen] = useState<readonly Kind[]>(['videos']);
  const used = 11 + sizeOf(things);

  const freeUp = (): void => {
    setThings(things.filter(({ value }) => !chosen.includes(value)));
    setChosen([]);
  };

  return (
    <StorageFull
      title={things.length === THINGS.length ? 'Your phone is full' : 'There is room again'}
      items={things}
      used={used}
      free={32 - used}
      format={(size) => `${size} GB`}
      value={chosen}
      onChange={setChosen}
      onFree={freeUp}
    />
  );
};

export { StorageFullExample };
