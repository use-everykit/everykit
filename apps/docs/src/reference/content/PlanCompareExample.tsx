import { useState, type FC } from 'react';

import { PlanCompare } from '@everykit/ui';

type Plan = 'free' | 'plus' | 'team';

const PlanCompareExample: FC = () => {
  const [plan, setPlan] = useState<Plan>('plus');

  return (
    <PlanCompare
      label="Plans"
      plans={[
        { value: 'free', name: 'Free', price: '$0' },
        { value: 'plus', name: 'Plus', price: '$6' },
        { value: 'team', name: 'Team', price: '$15' },
      ]}
      features={[
        { label: 'Storage', plans: { free: '2 GB', plus: '200 GB', team: '2 TB' } },
        { label: 'Works offline', plans: { free: false, plus: true, team: true } },
        { label: 'Shared folders', plans: { free: false, plus: false, team: true } },
      ]}
      value={plan}
      onChange={setPlan}
    />
  );
};

export { PlanCompareExample };
