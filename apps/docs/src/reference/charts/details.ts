import { type Details } from '@/catalog';

const HIDDEN_LABEL: string = 'Names the chart for screen readers. It is not visible.';

const FORMAT: string =
  'Turns a value into text, for example to add a unit. Without it, numbers follow the locale.';

const SCRUB_KEYS: string =
  'On the web, the arrow keys move to the value before or after, and Home and End to the first and the last.';

const SCRUB_READER: string =
  'Screen readers treat it as a slider: swiping up or down reads the next value.';

const details: Readonly<Record<string, Details>> = {
  LineChart: {
    notes: [
      'Points lie at equal distances. Fill in missing days yourself, or the line looks steeper than it is.',
      SCRUB_READER,
      SCRUB_KEYS,
      'In right-to-left languages, the time runs from right to left.',
    ],
    related: ['PriceHistory', 'BarChart', 'GapChart'],
    props: {
      label: HIDDEN_LABEL,
      data: 'The values from the first to the last.',
      onChange: 'Gets the index of the point under the finger.',
      format: `${FORMAT} Used for the large number at the top.`,
    },
  },
  BarChart: {
    notes: [
      'The highest value sets the scale, so the chart always has the same height.',
      'The bars show no numbers. Screen readers hear every label with its value.',
      'Give every bar a different label. It is used as the React key.',
    ],
    related: ['LineChart', 'StackedBars', 'SmallMultiples'],
    props: { label: HIDDEN_LABEL, data: 'The bars from the start to the end.' },
  },
  StackedBars: {
    notes: [
      'The list below follows the order of the stack, so the top part comes first.',
      'Up to nine parts get a color of their own. More than four or five are hard to tell apart.',
      'On the web, the arrow keys move from bar to bar.',
    ],
    related: ['BarChart', 'SplitBar', 'CategoryBars'],
    props: {
      label: HIDDEN_LABEL,
      bars: 'The bars from the start to the end, each with a `value` that names it in code.',
      value: 'The bar whose amounts are listed below.',
      onChange: 'Gets the `value` of the bar that was pressed.',
      format: `${FORMAT} Used in the list below the bars.`,
    },
  },
  SplitBar: {
    notes: [
      'The values do not have to add up to 100. The percentages are worked out from their sum.',
      'Percentages are rounded, so they can add up to 99 or 101.',
    ],
    related: ['StackedBars', 'StorageBar'],
    props: { label: HIDDEN_LABEL, parts: 'The parts from the start of the bar to its end.' },
  },
  SmallMultiples: {
    notes: [
      'The highest bar of each chart has the primary color, and its value is written below.',
      'Three charts fit in a row, or two where there is less room.',
    ],
    related: ['BarChart', 'LineChart'],
    props: { format: `${FORMAT} Used for the highest value of each chart.` },
  },
  ProgressBar: {
    notes: [
      'The percentage is only read aloud. Write it next to the bar if people should see it.',
      'Values below 0 or above 1 are drawn as empty or full.',
    ],
    related: ['ProgressRing', 'ProgressButton', 'BackgroundJob'],
    props: { label: 'Says what is in progress, for screen readers. It is not visible.' },
  },
  ProgressRing: {
    notes: [
      'The ring grows with the text size of the phone, up to 1.6 times.',
      'A text in the middle has to be short, as it stays on one line.',
    ],
    related: ['ProgressBar', 'GoalRings'],
    props: { label: 'Says what is in progress, for screen readers. It is not visible.' },
  },
  GoalRings: {
    notes: [
      'A ring stays full when a goal is passed. Put the real number in `text`.',
      'The rings are hidden from screen readers, which read the list beside them.',
    ],
    related: ['ProgressRing', 'WatchRings', 'HabitWeek'],
  },
  Gauge: {
    notes: [
      'The line of text at the bottom turns red with a warning icon when the value is outside `good`.',
      'A value outside `min` and `max` keeps the needle at the end of the dial.',
      'The dial runs from left to right in every language.',
    ],
    related: ['ScaleBar', 'LabResult', 'ProgressRing'],
    props: {
      label: 'Says what is measured, for screen readers. It is not visible.',
      value: 'The reading that the needle points to.',
      min: 'Where the dial starts.',
      max: 'Where the dial ends.',
    },
  },
  ScaleBar: {
    notes: [
      'The band is written out next to its color, so it can be read without telling colors apart.',
      'A value on the edge between two bands belongs to the higher one, unless the lower one has `includesEnd`.',
    ],
    related: ['Gauge', 'LabResult'],
    props: {
      label: 'Says what is measured, for screen readers. It is not visible.',
      value: 'The number that the arrow points to.',
      min: 'Where the first band starts.',
    },
  },
  CategoryBars: {
    notes: [
      'All bars share one scale, so a long bar is always more money than a short one.',
      'The mark on each bar is the limit. The text below turns red once it is passed.',
    ],
    related: ['StackedBars', 'TransactionList', 'BalanceHeader'],
    props: {
      items: 'The categories from top to bottom.',
      format: 'Turns an amount into text, for example to add the currency.',
    },
  },
  StorageBar: {
    notes: ['The free space is what remains of `total` after all parts.'],
    related: ['StorageFull', 'SplitBar'],
    props: {
      parts: 'What takes up space. A part with an `action` gets a button.',
      total: 'All the space there is, in the same unit as the parts.',
    },
  },
  PriceHistory: {
    notes: [
      'The line has steps, as a price holds until the next one.',
      'The prices need equal time between them, such as one per day or week. With an odd number of them, the date in the middle sits exactly below its price.',
      SCRUB_KEYS,
    ],
    related: ['LineChart', 'Product'],
    props: {
      name: 'The product. It shows next to the date of the chosen price.',
      currency: 'A code such as `USD` or `EUR`.',
      onChange: 'Gets the index of the price under the finger.',
      max: 'The highest price to make room for. The chart grows if a price is higher.',
    },
  },
  GapChart: {
    notes: [
      'Where the actual line is above the plan, the gap is striped in red. Below the plan it is green.',
      'Both lines start at the same moment and use the same step, such as a week.',
      'Screen readers get the title, the detail and the two names, so put the numbers in there.',
    ],
    related: ['LineChart', 'Gantt', 'SavingsGoal'],
    props: {
      plan: 'The planned values, one for each step.',
      format: `${FORMAT} Used for the values beside the lines.`,
    },
  },
  DotPairs: {
    notes: [
      'An arrow next to the numbers says if the value went up or down.',
      'The scale starts at zero.',
    ],
    related: ['BeforeAfter', 'SmallMultiples', 'BarChart'],
    props: {
      pairs: 'The rows from top to bottom.',
      max: 'Where the scale ends. Use 100 for percentages.',
      format: FORMAT,
    },
  },
  Funnel: {
    notes: [
      'The first step sets the scale, and the bars of the others are measured against it.',
      'The number below a step is how many people did not get to the next one.',
    ],
    related: ['BarChart', 'Steps'],
  },
  ActivityGrid: {
    notes: [
      'Each column is a week. The size of a square says how much was done, so color is not needed to read it.',
      SCRUB_READER,
      SCRUB_KEYS,
    ],
    related: ['HabitWeek', 'Streak', 'LineChart'],
    props: {
      label: HIDDEN_LABEL,
      weeks: 'The weeks from the first to the last.',
      onChange: 'Gets the index of the week under the finger.',
    },
  },
  RatingBreakdown: {
    notes: [
      'The average and the total are worked out from `counts`.',
      'The rows work as a filter. Show only the matching reviews when one is chosen.',
    ],
    related: ['Rating', 'Review', 'Product'],
    props: { label: 'Names the rows for screen readers. It is not visible.' },
  },
};

export { details };
