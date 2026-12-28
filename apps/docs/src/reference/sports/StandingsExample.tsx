import { type FC } from 'react';

import { Standings, type LeagueTeam } from '@everykit/ui';

const TEAMS: readonly LeagueTeam[] = [
  { id: 'riverside', name: 'Riverside', played: 18, goalDifference: 21, points: 41 },
  { id: 'eastgate', name: 'Eastgate', played: 18, goalDifference: 14, points: 37 },
  { id: 'oldtown', name: 'Old Town', played: 17, goalDifference: 0, points: 24 },
  { id: 'millpond', name: 'Millpond', played: 18, goalDifference: -9, points: 17 },
  { id: 'northfield', name: 'Northfield', played: 17, goalDifference: -26, points: 9 },
];

const StandingsExample: FC = () => (
  <Standings
    label="City league, spring season"
    teams={TEAMS}
    promote={1}
    relegate={1}
    highlight="eastgate"
  />
);

export { StandingsExample };
