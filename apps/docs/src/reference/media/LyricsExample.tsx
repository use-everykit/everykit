import { useState, type FC } from 'react';

import { Lyrics, type LyricsLine } from '@everykit/ui';

const LINES: readonly LyricsLine[] = [
  { start: 12, text: 'The ferry left without us' },
  { start: 17, text: 'We walked along the wall' },
  { start: 23, text: 'You counted all the lanterns' },
  { start: 28, text: 'I could not see them all' },
];

const LyricsExample: FC = () => {
  const [position, setPosition] = useState<number>(18);

  return <Lyrics lines={LINES} position={position} onSeek={setPosition} />;
};

export { LyricsExample };
