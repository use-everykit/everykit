import { type FC } from 'react';

import { MatchScore } from '@everykit/ui';

const MatchScoreExample: FC = () => (
  <MatchScore
    minute={74}
    home={{
      name: 'Eastgate',
      score: 2,
      goals: [
        { minute: 18, player: 'Marta Lindqvist' },
        { minute: 70, player: 'Joy Adeyemi' },
      ],
    }}
    away={{
      name: 'Riverside',
      score: 1,
      goals: [{ minute: 43, player: 'Clara Benz' }],
    }}
  />
);

export { MatchScoreExample };
