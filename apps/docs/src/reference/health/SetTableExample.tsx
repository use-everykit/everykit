import { useState, type FC } from 'react';

import { SetTable, type WorkoutSet } from '@everykit/ui';

const SetTableExample: FC = () => {
  const [sets, setSets] = useState<readonly WorkoutSet[]>([
    { weight: 40, reps: 10, done: true, previous: { weight: 40, reps: 8 } },
    { weight: 47.5, reps: 8, done: true, previous: { weight: 45, reps: 8 } },
    { weight: 47.5, reps: 8, done: false, previous: { weight: 45, reps: 7 } },
    { weight: 50, reps: 5, done: false },
  ]);

  return <SetTable title="Bench press" unit="kg" sets={sets} onChange={setSets} />;
};

export { SetTableExample };
