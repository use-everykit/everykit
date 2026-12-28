import { useState, type FC } from 'react';

import { Episode, type Chapter } from '@everykit/ui';

const CHAPTERS: readonly Chapter[] = [
  { id: 'intro', title: 'A letter from Norway', start: 0 },
  { id: 'bread', title: 'Why the bread was gray', start: 260 },
  { id: 'mill', title: 'Inside the last water mill', start: 1015 },
  { id: 'recipe', title: 'Baking it at home', start: 1720 },
];

const EpisodeExample: FC = () => {
  const [position, setPosition] = useState<number>(640);

  return (
    <Episode
      title="The miller of Lom"
      detail="Slow Food Stories, episode 41"
      chapters={CHAPTERS}
      position={position}
      duration={2280}
      onSeek={setPosition}
    />
  );
};

export { EpisodeExample };
