import { useState, type FC } from 'react';

import { Ranking, type Option } from '@everykit/ui';

type Trip = 'lake' | 'museum' | 'climbing' | 'zoo';

const TRIPS: readonly Option<Trip>[] = [
  { value: 'lake', label: 'Day at the lake' },
  { value: 'climbing', label: 'Climbing hall' },
  { value: 'museum', label: 'Train museum' },
  { value: 'zoo', label: 'Zoo' },
];

const RankingExample: FC = () => {
  const [trips, setTrips] = useState<readonly Option<Trip>[]>(TRIPS);

  return <Ranking label="Your favorite class trip" items={trips} onChange={setTrips} />;
};

export { RankingExample };
