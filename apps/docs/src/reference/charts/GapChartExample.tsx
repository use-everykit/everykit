import { type FC } from 'react';

import { GapChart } from '@everykit/ui';

const inThousands = (amount: number): string => (amount === 0 ? '$0' : `$${amount / 1000}k`);

const GapChartExample: FC = () => (
  <GapChart
    title="$1,300 over plan"
    detail="Kitchen, week 6 of 8"
    plan={[0, 2000, 4500, 6000, 7500, 9000, 10500, 11500, 12000]}
    actual={[0, 1200, 3600, 6400, 8300, 10100, 11800]}
    format={inThousands}
    axis={['Start', 'Week 4', 'Week 8']}
    names={{ plan: 'Plan, $12,000', actual: 'Spent, $11,800' }}
  />
);

export { GapChartExample };
