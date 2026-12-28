import { type FC } from 'react';

import { BarChart } from '@everykit/ui';

const BarChartExample: FC = () => (
  <BarChart
    label="Loaves sold this week"
    highlight="Sat"
    format={(loaves) => `${loaves} loaves`}
    data={[
      { label: 'Tue', value: 46 },
      { label: 'Wed', value: 52 },
      { label: 'Thu', value: 49 },
      { label: 'Fri', value: 78 },
      { label: 'Sat', value: 121 },
      { label: 'Sun', value: 95 },
    ]}
  />
);

export { BarChartExample };
