import { type Details } from '@/catalog';

const details: Readonly<Record<string, Details>> = {
  MedicineDay: {
    notes: [
      'Times are written as `07:30` and show in the format of the current language.',
      'It sends no reminders. Schedule them with a package such as `expo-notifications`.',
      'Start each day with an empty `value`.',
    ],
    related: ['DoseField', 'Checklist', 'HabitWeek'],
    props: {
      groups: 'The times of the day, each with a title, an icon and its doses.',
      onChange: 'Gets the ids of all doses that are now checked.',
    },
  },
  DoseField: {
    notes: [
      'Each half of a tablet can be pressed, so half tablets need no extra field.',
      'At least one time of day stays chosen.',
      'It warns when it is too much, but does not stop anybody. Check the amount before you save it.',
    ],
    related: ['MedicineDay', 'Stepper', 'Notice'],
    props: {
      times: 'The times of day to choose from. Each has a `value` and a `label`.',
      maxPerDay: 'The most tablets in one day. With more, the note below turns into a warning.',
      value: 'How many tablets each time, and at which times.',
      onChange: 'Gets the new amount together with the times.',
    },
  },
  BodyMap: {
    notes: [
      'One press marks a mild pain, the next a strong one, and the third takes the mark away.',
      'Left and right are those of the person. The left knee is on the right when the body faces you.',
      'The list next to the body names the marked places on the front and the back.',
    ],
    related: ['ScoreScale', 'MoodPicker', 'BodyMeasures'],
    props: {
      onViewChange: 'Gets `front` or `back` when people turn the body around.',
      onChange: 'Gets all marked places after the press.',
    },
  },
  BodyMeasures: {
    notes: [
      'You always store kilos and centimeters. The other units are only for the person who types.',
      'An empty field gives `undefined`.',
      'With little room, the fields go below each other.',
    ],
    related: ['UnitField', 'Stepper', 'BodyMap'],
    props: {
      units: '`metric` or `imperial`.',
      onUnitsChange: 'Gets the other kind of units when people switch.',
      onChange: 'Gets both measures, in kilos and centimeters.',
    },
  },
  LabResult: {
    notes: [
      'The lowest and the highest value of the range still count as usual.',
      'Ranges differ between labs, so take them from the report.',
      'An icon and a word tell where the value is, not only the color.',
    ],
    related: ['ScaleBar', 'Gauge', 'Facts'],
    props: {
      value: 'The number that was measured.',
      unit: 'Shows after each number, such as `mmol/L`.',
    },
  },
  SleepStages: {
    notes: [
      'The total at the top leaves out the time awake.',
      'Each stage has its own row, so the chart can be read without the colors.',
    ],
    related: ['WatchSleep', 'BarChart', 'StackedBars'],
  },
  NutritionLabel: {
    notes: [
      'Give the amounts for 100 g or 100 ml, as they are on the package. The rest is worked out.',
      'The percentages are shares of `daily`. A fact without it has none.',
      'Two facts cannot have the same label.',
    ],
    related: ['Facts', 'Segments', 'Table'],
    props: {
      portions: 'The portions to choose from, with their `size` in grams or milliliters.',
      value: 'The portion that is chosen.',
      onChange: 'Gets the `value` of the portion that was pressed.',
    },
  },
  SetTable: {
    notes: [
      'The total at the top is weight times reps, added up over the sets that are done.',
      'Weights take two decimals. Reps are whole numbers.',
      'An empty field gives `undefined` for that weight or those reps.',
    ],
    related: ['Checklist', 'Stepper', 'Streak'],
    props: {
      sets: 'The sets from first to last. `previous` is what was lifted last time.',
      onChange: 'Gets all sets after each change.',
    },
  },
};

export { details };
