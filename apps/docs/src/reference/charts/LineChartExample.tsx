import { useState, type FC } from 'react';

import { LineChart, type ChartPoint } from '@everykit/ui';

const VISITORS: readonly ChartPoint[] = [
  { label: 'Visitors on Monday', value: 312 },
  { label: 'Visitors on Tuesday', value: 287 },
  { label: 'Visitors on Wednesday', value: 405 },
  { label: 'Visitors on Thursday', value: 391 },
  { label: 'Visitors on Friday', value: 528 },
  { label: 'Visitors on Saturday', value: 874 },
  { label: 'Visitors on Sunday', value: 760 },
];

const LineChartExample: FC = () => {
  const [day, setDay] = useState<number>(5);

  return (
    <LineChart
      label="Museum visitors this week"
      data={VISITORS}
      value={day}
      onChange={setDay}
      max={1000}
      axis={['Mon', 'Thu', 'Sun']}
    />
  );
};

export { LineChartExample };
