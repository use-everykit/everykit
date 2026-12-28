import { useState, type FC } from 'react';

import { RepeatRule, type Repeat } from '@everykit/ui';

const RepeatRuleExample: FC = () => {
  const [watering, setWatering] = useState<Repeat>({
    every: 1,
    unit: 'week',
    on: ['wed', 'sat'],
  });

  return <RepeatRule value={watering} onChange={setWatering} today="2027-04-05" />;
};

export { RepeatRuleExample };
