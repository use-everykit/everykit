import { type FC } from 'react';

import { Bracket, useToast, type CupRound } from '@everykit/ui';

const ROUNDS: readonly CupRound[] = [
  {
    title: 'Semi-finals',
    matches: [
      {
        id: 'court-1',
        sides: [
          { name: 'Ingrid', score: 2, won: true },
          { name: 'Mateo', score: 0 },
        ],
      },
      {
        id: 'court-2',
        sides: [
          { name: 'Hana', score: 1 },
          { name: 'Kofi', score: 2, won: true },
        ],
      },
    ],
  },
  {
    title: 'Final on Sunday',
    matches: [{ id: 'final', sides: [{ name: 'Ingrid' }, { name: 'Kofi' }] }],
  },
];

const BracketExample: FC = () => {
  const showToast = useToast();

  return (
    <Bracket
      label="Badminton club cup"
      rounds={ROUNDS}
      onPressMatch={(id) =>
        showToast(id === 'final' ? 'Starts on Sunday at 3 PM' : 'Played on Friday evening')
      }
    />
  );
};

export { BracketExample };
