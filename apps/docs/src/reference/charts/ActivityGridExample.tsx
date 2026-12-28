import { useState, type FC } from 'react';

import { ActivityGrid, type ActivityWeek } from '@everykit/ui';

const WEEKS: readonly ActivityWeek[] = [
  { title: '1 h 20', detail: '2 swims, week of March 1', days: [0, 1, 0, 0, 0, 1, 0] },
  { title: '2 h 45', detail: '3 swims, week of March 8', days: [0, 1, 0, 1, 0, 0, 2] },
  { title: '40 min', detail: '1 swim, week of March 15', days: [0, 0, 0, 1, 0, 0, 0] },
  { title: '3 h 25', detail: '4 swims, week of March 22', days: [1, 0, 1, 0, 1, 0, 2] },
  { title: '2 h 5', detail: '2 swims, week of March 29', days: [0, 1, 0, 0, 0, 0, 2] },
  { title: '3 h 30', detail: '3 swims, week of April 5', days: [0, 2, 0, 1, 0, 0, 2] },
  { title: '2 h', detail: '3 swims, week of April 12', days: [1, 0, 1, 0, 0, 1, 0] },
  { title: '4 h 10', detail: '4 swims, week of April 19', days: [0, 1, 0, 2, 0, 1, 2] },
];

const ActivityGridExample: FC = () => {
  const [week, setWeek] = useState<number>(7);

  return (
    <ActivityGrid
      label="Swimming by week"
      weeks={WEEKS}
      value={week}
      onChange={setWeek}
      levels={['Rest', 'Up to an hour', 'Longer']}
      axis={['Mar 1', 'Apr 19']}
    />
  );
};

export { ActivityGridExample };
