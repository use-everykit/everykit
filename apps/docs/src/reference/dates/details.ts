import { type Details } from '@/catalog';

const LIMITS = {
  min: 'The first day that can be picked, such as `2027-01-14`. Months before it cannot be opened.',
  max: 'The last day that can be picked. Months after it cannot be opened.',
  isDisabled: 'Gets an ISO day and returns true if it cannot be picked, such as a holiday.',
  weekStart: 'The day in the first column.',
} as const;

const TODAY: string =
  'Today as an ISO day such as `2027-01-14`. Read from the clock of the device when left out.';

const CALENDAR_KEYS: string =
  'On the web, the arrow keys move by a day or a week, Page Up and Page Down by a month, and Home and End go to the ends of the week.';

const details: Readonly<Record<string, Details>> = {
  Calendar: {
    notes: [
      "With `mode=\"range\"`, `value` and `onChange` take a `DateRange` such as `{ from: '2027-01-14', until: '2027-01-18' }`.",
      'In a range, the first press sets the first day and the next one the last. A press on an earlier day starts over.',
      CALENDAR_KEYS,
      'Days are text without a time zone, so a picked day stays the same day in every country.',
    ],
    related: ['DateField', 'DateRangeField', 'MonthPlans'],
    props: { ...LIMITS, mode: 'Use `range` to pick a first and a last day.' },
  },
  DateField: {
    notes: [
      'A pick closes the sheet right away. There is no button to confirm.',
      'The date is written in the order and words of the current language.',
    ],
    related: ['Calendar', 'WhenField', 'BirthDateField'],
    props: {
      ...LIMITS,
      label: 'Stands above the field and is the title of the sheet.',
      placeholder: 'Shows while no day is picked. "Choose a day" when left out.',
    },
  },
  DateRangeField: {
    notes: [
      'The last day has to come after the first, so a stay is at least one night.',
      'If the first day moves past the last one, the whole stay moves along and keeps its length.',
    ],
    related: ['Calendar', 'DateField', 'StayCard'],
    props: {
      max: 'The last day that can be picked.',
      value: 'The two days. `until` is missing while only the first one is picked.',
    },
  },
  TimeField: {
    notes: [
      '`onChange` runs with every tap in the sheet, before "Done" is pressed.',
      'The value is always on the 24 hour clock. People see it the way their language writes it.',
      'The sheet starts at noon while there is no value.',
    ],
    related: ['TimeGrid', 'WhenField', 'DateField'],
    props: {
      label: 'Stands above the field and is the title of the sheet.',
      onChange: 'Gets the time on the 24 hour clock, such as `14:20`.',
      placeholder: 'Shows while no time is picked. "Choose a time" when left out.',
    },
  },
  TimeGrid: {
    notes: [
      'The plus and minus buttons change the time by one minute, for times between the tiles.',
      'The afternoon hours have another color than the morning hours.',
      'On the web, the arrow keys move through the hours and through the minutes.',
    ],
    related: ['TimeField', 'TimeSlots'],
    props: { onChange: 'Gets the time on the 24 hour clock, such as `14:20`.' },
  },
  WhenField: {
    notes: [
      'A new day keeps the time. The first day that is picked starts at noon.',
      'The value has no time zone. Add one before you send it to a server.',
    ],
    related: ['DateField', 'TimeField', 'RepeatRule'],
    props: {
      ...LIMITS,
      label: 'Stands above the field and is the title of the sheets.',
      onChange: 'Gets the day and the time in the same form as `value`.',
    },
  },
  BirthDateField: {
    notes: [
      'After the last digit of a box, the next one gets the focus.',
      'A date that does not exist, such as February 30, shows an error, and so does one in the future.',
      '`minAge` shows the error but does not hold back `onChange`. Check the age again on your server.',
    ],
    related: ['AgeCheck', 'DateField'],
    props: { today: `${TODAY} The age is counted up to it.` },
  },
  AgeCheck: {
    notes: [
      'The date stays inside the component. `onResult` gets only true or false.',
      'People who are too young still have a button to press, so they are not stuck on the page.',
    ],
    related: ['BirthDateField', 'Consent'],
    props: { minAge: 'The youngest age that is allowed, in years.', today: TODAY },
  },
  TimeSlots: {
    notes: [
      'The number of columns follows from the width, so a tablet shows more of them than a phone.',
      'On the web, the arrow keys move between the free times and skip those that are taken.',
    ],
    related: ['TimeField', 'Calendar', 'DayParts'],
    props: {
      label: 'Names the group for screen readers. It is not visible.',
      slots: 'The times in the order they show. Taken ones have `disabled`.',
      value: 'The time that is picked, such as `10:30`.',
      onChange: 'Gets the time that was pressed.',
    },
  },
  DayParts: {
    notes: [
      'The tiles are taller the closer they are to the middle of the day.',
      'They lie below each other when there is not enough room for one row.',
    ],
    related: ['TimeSlots', 'QuietHours', 'DoseField'],
    props: {
      label: 'Names the group for screen readers. It is not visible.',
      onChange: 'Gets the parts that are on after the press.',
    },
  },
  RepeatRule: {
    notes: [
      'A weekly rule keeps at least one weekday. The last one cannot be turned off.',
      'Dates by month stay in shorter months: a month after January 31 is the last day of February.',
      'It only describes the rule. Your app has to create the events or notifications.',
    ],
    related: ['WhenField', 'HabitWeek'],
    props: {
      weekStart: 'The first of the seven weekday tiles.',
      value: 'How many days, weeks or months lie in between, and the weekdays for a weekly rule.',
    },
  },
  QuietHours: {
    notes: [
      'The hours can run past midnight, such as from 22:00 to 07:00.',
      'It only sets the hours. Holding back the notifications is up to your app or server.',
    ],
    related: ['TimeField', 'Switch', 'NotificationList'],
    props: { value: 'The start and the end on the 24 hour clock.' },
  },
  SentenceTime: {
    notes: ['A press opens the same sheet as `TimeField`, with minutes in steps of five.'],
    related: ['Sentence', 'SentencePick', 'TimeField'],
    props: {
      label: 'The title of the sheet. Screen readers say it before the time.',
      onChange: 'Gets the time on the 24 hour clock, such as `07:00`.',
    },
  },
  OpeningHours: {
    notes: [
      'Two ranges on one day make a break. A range that ends before it starts runs past midnight.',
      'Set `now` for a shop in another time zone. The clock of the device would be wrong there.',
      'On a prerendered web page, the open or closed tag appears once the page runs in the browser, unless `now` is set.',
    ],
    related: ['OpeningHoursField', 'PlaceCard'],
    props: {
      hours: 'The opening times of each weekday. An empty list means closed.',
      weekStart: 'The weekday at the top.',
    },
  },
  OpeningHoursField: {
    notes: [
      'A day that is switched on starts with 9:00 to 17:00.',
      'The button below copies the hours of the first day to all other days that are open. Closed days stay closed.',
      'Days with a break show both ranges, but people cannot add or remove a break here.',
    ],
    related: ['OpeningHours', 'TimeField'],
    props: {
      weekStart: 'The weekday at the top, whose hours can be copied to the others.',
      value: 'The opening times of each weekday. An empty list means closed.',
    },
  },
  DayAgenda: {
    notes: [
      'Events outside `from` and `until` are left out. Those that reach over the edge are cut there.',
      'An event has to end on the day it starts. Split one that runs past midnight.',
      'The hours get taller with larger text, so put it in a scroll view.',
    ],
    related: ['WeekView', 'MonthPlans', 'Timeline'],
    props: {
      until: 'The last hour to show.',
      onPressEvent: 'Gets the id of the event that was pressed.',
    },
  },
  WeekView: {
    notes: [
      'The columns have room for an icon only. Title and time show below once an event is pressed.',
      'Short events can be pressed a bit above and below their block.',
      'An event has to end on the day it starts.',
    ],
    related: ['DayAgenda', 'MonthPlans'],
    props: {
      events: 'The events in any order. Those of other weeks are left out.',
      until: 'The hour at the bottom of the columns.',
      today: 'The day whose name is marked, such as `2027-01-14`.',
      value: 'The id of the event that shows below the week.',
      onChange: 'Gets the id of the event that was pressed.',
    },
  },
  MonthPlans: {
    notes: [
      'A day has three dots at most. Screen readers hear the real number of plans.',
      CALENDAR_KEYS,
    ],
    related: ['Calendar', 'DayAgenda', 'WeekView'],
    props: {
      onMonthChange:
        'Gets the month to show next, such as `2027-03`. A good place to load its plans.',
      weekStart: LIMITS.weekStart,
      value: 'The day whose plans are listed, such as `2027-02-14`.',
      onChange: 'Gets the day that was pressed.',
    },
  },
  Gantt: {
    notes: [
      'It shows the plan and cannot be edited by dragging.',
      'Tasks that reach past the weeks shown are cut at the edge.',
      'A task that has not started shows the number of the week it begins in.',
    ],
    related: ['Timeline', 'GapChart', 'Checklist'],
    props: {
      tasks: 'The rows from top to bottom.',
      weeks: 'How many weeks the chart is wide.',
      today: 'Draws a line at this day, such as `2027-02-04`. There is no line when left out.',
    },
  },
  HabitWeek: {
    notes: ['Any of the seven days can be pressed, those still to come as well.'],
    related: ['Streak', 'Checklist', 'ActivityGrid'],
    props: {
      habits: 'The habits from top to bottom.',
      onToggle: 'Gets the id of the habit and the ISO day. Add the day to `done` or take it out.',
    },
  },
  Countdown: {
    notes: [
      'It counts whole days and stops at 0 after the date has passed.',
      'Screen readers hear the number and the label as one sentence.',
    ],
    related: ['Clocks', 'TryAgainLater', 'WatchTimer'],
    props: {
      detail: 'A line below, such as the date and the place.',
      today: TODAY,
      children: 'Goes below the text, such as a `Notice`.',
    },
  },
  Clocks: {
    notes: [
      'Places where it is night, from 22:00 to 7:00, have a moon and another color.',
      'Daylight saving time is included, as the time zones come from `Intl`.',
      'If it is another day there, the weekday is added.',
    ],
    related: ['ZoneOverlap', 'Countdown'],
    props: { places: 'The rows from top to bottom.' },
  },
};

export { details };
