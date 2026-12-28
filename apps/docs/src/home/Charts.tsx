import { useState, type FC } from 'react';

import {
  ActivityGrid,
  CategoryBars,
  Gauge,
  GoalRings,
  LineChart,
  SplitBar,
  StackedBars,
  type ActivityWeek,
  type ChartPoint,
} from '@everykit/ui';

type Month = 'jan' | 'feb' | 'mar' | 'apr';

const BIKES: readonly ChartPoint[] = [
  { label: 'Bikes on Monday', value: 412 },
  { label: 'Bikes on Tuesday', value: 455 },
  { label: 'Bikes on Wednesday', value: 398 },
  { label: 'Bikes on Thursday', value: 520 },
  { label: 'Bikes on Friday', value: 611 },
  { label: 'Bikes on Saturday', value: 842 },
  { label: 'Bikes on Sunday', value: 790 },
];

const SWIMS: readonly ActivityWeek[] = [
  { title: '1 h 10', detail: '2 swims, week of March 1', days: [0, 1, 0, 0, 0, 1, 0] },
  { title: '2 h 30', detail: '3 swims, week of March 8', days: [0, 1, 0, 1, 0, 0, 2] },
  { title: '45 min', detail: '1 swim, week of March 15', days: [0, 0, 0, 1, 0, 0, 0] },
  { title: '3 h 20', detail: '4 swims, week of March 22', days: [1, 0, 1, 0, 1, 0, 2] },
  { title: '2 h', detail: '2 swims, week of March 29', days: [0, 1, 0, 0, 0, 0, 2] },
  { title: '3 h 40', detail: '3 swims, week of April 5', days: [0, 2, 0, 1, 0, 0, 2] },
];

const BikesInTown: FC = () => {
  const [day, setDay] = useState<number>(5);

  return (
    <LineChart
      label="Bikes across the bridge this week"
      data={BIKES}
      value={day}
      onChange={setDay}
      max={1000}
      axis={['Mon', 'Thu', 'Sun']}
    />
  );
};

const Electricity: FC = () => {
  const [month, setMonth] = useState<Month>('feb');

  return (
    <StackedBars
      label="Electricity by month"
      parts={['Heat pump', 'Car', 'Everything else']}
      bars={[
        { value: 'jan', label: 'Jan', amounts: [390, 110, 170] },
        { value: 'feb', label: 'Feb', amounts: [345, 125, 165] },
        { value: 'mar', label: 'Mar', amounts: [230, 140, 160] },
        { value: 'apr', label: 'Apr', amounts: [120, 130, 155] },
      ]}
      value={month}
      onChange={setMonth}
      format={(amount) => `${amount} kWh`}
      formatTotal={String}
    />
  );
};

const Swims: FC = () => {
  const [week, setWeek] = useState<number>(5);

  return (
    <ActivityGrid
      label="Swimming by week"
      weeks={SWIMS}
      value={week}
      onChange={setWeek}
      levels={['Rest', 'Up to an hour', 'Longer']}
      axis={['Mar 1', 'Apr 5']}
    />
  );
};

const Charts: FC = () => (
  <div className="showcase">
    <div className="showcase-column">
      <BikesInTown />
      <SplitBar
        label="How people get to work"
        parts={[
          { label: 'By bike', value: 38 },
          { label: 'By train or bus', value: 29 },
          { label: 'By car', value: 18 },
          { label: 'On foot', value: 9 },
        ]}
      />
    </div>
    <div className="showcase-column">
      <GoalRings
        goals={[
          { label: 'Steps', icon: 'footprints', value: 6830, goal: 9000, text: '6,830 of 9,000' },
          { label: 'Exercise', icon: 'bike', value: 24, goal: 30, text: '24 of 30 min' },
          { label: 'Water', icon: 'glass', value: 5, goal: 8, text: '5 of 8 glasses' },
        ]}
      />
      <Swims />
      <Gauge
        label="Greenhouse"
        value={21}
        min={0}
        max={40}
        good={[16, 26]}
        format={(value) => `${value} °C`}
        detail="Right for tomatoes"
      />
    </div>
    <div className="showcase-column">
      <Electricity />
      <CategoryBars
        format={(amount) => `€${amount}`}
        items={[
          { label: 'Groceries', icon: 'cart', amount: 312, limit: 420 },
          { label: 'Restaurants', icon: 'fork-knife', amount: 184, limit: 150 },
        ]}
      />
    </div>
  </div>
);

export { Charts };
