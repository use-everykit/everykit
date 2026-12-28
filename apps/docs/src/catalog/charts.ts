import { type CatalogGroup } from './types';

const charts: CatalogGroup = {
  slug: 'charts',
  title: 'Charts',
  icon: 'target',
  summary: 'Line and bar charts, gauges, rings and progress, all readable by a screen reader.',
  entries: {
    LineChart: {
      summary: 'A line graph of values over time. Drag a finger along it to read each value.',
      keywords: 'line graph time series plot trend',
    },
    BarChart: {
      summary: 'A small bar chart with one bar per value, where one of the bars can stand out.',
      keywords: 'bar graph column chart histogram statistics',
    },
    StackedBars: {
      summary: 'Totals split into parts, such as sales by month. Pressing a bar lists its amounts.',
      keywords: 'stacked bar chart column breakdown totals',
    },
    SplitBar: {
      summary: 'One bar that shows how a whole is divided, with a percentage for every part.',
      keywords: 'pie chart donut proportion share percentage',
    },
    SmallMultiples: {
      summary: 'Several small bar charts on one scale, to compare places, products or years.',
      keywords: 'small multiples sparkline trellis comparison grid',
    },
    ProgressBar: {
      summary: 'A thin bar that shows how much of a task is done, such as an upload or a course.',
      keywords: 'progress indicator loading bar percent linear',
    },
    ProgressRing: {
      summary:
        'Progress as a circle, with the percentage or a short text of your own in the middle.',
      keywords: 'circular progress circle indicator percent donut',
    },
    GoalRings: {
      summary: 'Up to three daily goals as rings inside each other, for fitness and habit apps.',
      keywords: 'activity rings fitness goals circular progress',
    },
    Gauge: {
      summary:
        'A dial with a needle for one reading, such as pressure or speed, and its good range.',
      keywords: 'speedometer meter dial needle gauge chart',
    },
    ScaleBar: {
      summary:
        'Shows which band a value falls into, such as low, normal or high for a test result.',
      keywords: 'meter range indicator bands level scale',
    },
    CategoryBars: {
      summary: 'Spending by category, each with a bar, its limit and what is left of the budget.',
      keywords: 'budget spending expenses categories limit chart',
    },
    StorageBar: {
      summary: 'What takes up the space on a device or in an account, and how much of it is free.',
      keywords: 'disk usage storage space quota memory',
    },
    PriceHistory: {
      summary: 'A price chart for a product, with the lowest price so far and what it costs today.',
      keywords: 'price chart tracker history step shopping',
    },
    GapChart: {
      summary: 'Compares a plan with what happened and fills the gap between the two lines.',
      keywords: 'budget actual variance forecast comparison chart',
    },
    DotPairs: {
      summary: 'Two dots per row, one for before and one for after, to show what changed.',
      keywords: 'dumbbell chart dot plot before after',
    },
    Funnel: {
      summary: 'How many people reach each step of a sign-up or a checkout, and where they stop.',
      keywords: 'funnel chart conversion analytics drop-off steps',
    },
    ActivityGrid: {
      summary: 'Weeks of training or other activity as a grid of days, with one week chosen.',
      keywords: 'heatmap contribution graph calendar activity streak',
    },
    RatingBreakdown: {
      summary:
        'The average rating and a bar for each number of stars. Pressing a bar filters the reviews.',
      keywords: 'star rating reviews histogram average distribution',
    },
  },
};

export { charts };
