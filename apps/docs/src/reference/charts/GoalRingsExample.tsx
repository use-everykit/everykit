import { type FC } from 'react';

import { GoalRings } from '@everykit/ui';

const GoalRingsExample: FC = () => (
  <GoalRings
    goals={[
      { label: 'Steps', icon: 'footprints', value: 7420, goal: 9000, text: '7,420 of 9,000' },
      { label: 'Exercise', icon: 'bike', value: 22, goal: 30, text: '22 of 30 min' },
      { label: 'Water', icon: 'glass', value: 3, goal: 8, text: '3 of 8 glasses' },
    ]}
  />
);

export { GoalRingsExample };
