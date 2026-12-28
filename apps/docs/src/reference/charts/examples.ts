import { type FC } from 'react';

import { ActivityGridExample } from './ActivityGridExample';
import { BarChartExample } from './BarChartExample';
import { CategoryBarsExample } from './CategoryBarsExample';
import { DotPairsExample } from './DotPairsExample';
import { FunnelExample } from './FunnelExample';
import { GapChartExample } from './GapChartExample';
import { GaugeExample } from './GaugeExample';
import { GoalRingsExample } from './GoalRingsExample';
import { LineChartExample } from './LineChartExample';
import { PriceHistoryExample } from './PriceHistoryExample';
import { ProgressBarExample } from './ProgressBarExample';
import { ProgressRingExample } from './ProgressRingExample';
import { RatingBreakdownExample } from './RatingBreakdownExample';
import { ScaleBarExample } from './ScaleBarExample';
import { SmallMultiplesExample } from './SmallMultiplesExample';
import { SplitBarExample } from './SplitBarExample';
import { StackedBarsExample } from './StackedBarsExample';
import { StorageBarExample } from './StorageBarExample';

const examples: Readonly<Record<string, FC>> = {
  LineChart: LineChartExample,
  BarChart: BarChartExample,
  StackedBars: StackedBarsExample,
  SplitBar: SplitBarExample,
  SmallMultiples: SmallMultiplesExample,
  ProgressBar: ProgressBarExample,
  ProgressRing: ProgressRingExample,
  GoalRings: GoalRingsExample,
  Gauge: GaugeExample,
  ScaleBar: ScaleBarExample,
  CategoryBars: CategoryBarsExample,
  StorageBar: StorageBarExample,
  PriceHistory: PriceHistoryExample,
  GapChart: GapChartExample,
  DotPairs: DotPairsExample,
  Funnel: FunnelExample,
  ActivityGrid: ActivityGridExample,
  RatingBreakdown: RatingBreakdownExample,
};

export { examples };
