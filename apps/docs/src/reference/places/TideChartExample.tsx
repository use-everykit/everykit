import { useState, type FC } from 'react';

import { TideChart, type TideTurn } from '@everykit/ui';

const TURNS: readonly TideTurn[] = [
  { time: '01:48', height: 0.6 },
  { time: '07:55', height: 4.2 },
  { time: '14:10', height: 0.9 },
  { time: '20:21', height: 3.9 },
];

const TideChartExample: FC = () => {
  const [time, setTime] = useState<string>('10:30');

  return <TideChart turns={TURNS} value={time} onChange={setTime} />;
};

export { TideChartExample };
