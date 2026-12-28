import { type CatalogGroup } from './types';

const dates: CatalogGroup = {
  slug: 'dates',
  title: 'Dates',
  icon: 'calendar',
  summary: 'Calendars, date and time fields, agendas, opening hours and countdowns.',
  entries: {
    Calendar: {
      summary:
        'A month calendar to pick one day or a range of days, with limits and days that are off.',
      keywords: 'date picker range month datepicker',
    },
    DateField: {
      summary: 'A form field for a date. It opens a calendar in a sheet and closes after the pick.',
      keywords: 'date picker input datepicker calendar form',
    },
    DateRangeField: {
      summary:
        'Arrival and departure on a strip of seven days, for hotel stays and other bookings.',
      keywords: 'date range picker check-in checkout booking nights',
    },
    TimeField: {
      summary: 'A form field for a time of day. It opens a sheet with hours and minutes to tap.',
      keywords: 'time picker input clock timepicker hour',
    },
    TimeGrid: {
      summary: 'A time picker without wheels: every hour and the usual minutes are tiles to tap.',
      keywords: 'time picker clock hours minutes timepicker',
    },
    WhenField: {
      summary: 'A date and time picker in one field, with shortcuts such as "Tomorrow at noon".',
      keywords: 'datetime picker schedule reminder date time',
    },
    BirthDateField: {
      summary: 'Date of birth typed as day, month and year, in the order the language writes them.',
      keywords: 'birthday date of birth dob age input',
    },
    AgeCheck: {
      summary: 'An age gate that asks for a birth date and only tells the app if it is old enough.',
      keywords: 'age gate verification minimum birthday parental',
    },
    TimeSlots: {
      summary: 'Appointment times to choose from. Times that are taken are struck through.',
      keywords: 'booking appointment schedule availability reservation',
    },
    DayParts: {
      summary:
        'Morning, noon, afternoon and evening as tiles, for a delivery window or a reminder.',
      keywords: 'time of day morning evening delivery window',
    },
    RepeatRule: {
      summary: 'Sets how often something repeats by day, week or month, and lists the next dates.',
      keywords: 'recurrence recurring rrule repeat schedule interval',
    },
    QuietHours: {
      summary: 'Picks the hours without notifications and draws them on a bar of the whole day.',
      keywords: 'do not disturb dnd bedtime mute notifications',
    },
    SentenceTime: {
      summary: 'A time to change inside a `Sentence`, as in "Wake me at 07:00 on weekdays".',
      keywords: 'inline time picker natural language form',
    },
    OpeningHours: {
      summary: 'The business hours of a shop by weekday, and whether it is open right now.',
      keywords: 'business hours store open closed schedule',
    },
    OpeningHoursField: {
      summary:
        'Lets a shop owner edit the opening hours of each weekday and copy them to other days.',
      keywords: 'business hours editor store schedule weekdays',
    },
    DayAgenda: {
      summary: 'A day view with events at their hours. Events that overlap stand side by side.',
      keywords: 'day view calendar schedule timetable events',
    },
    WeekView: {
      summary:
        'A week calendar with one column per day. Pressing an event shows its title and time.',
      keywords: 'week calendar schedule timetable events planner',
    },
    MonthPlans: {
      summary:
        'A month calendar with dots on busy days and a list of what is planned on the chosen one.',
      keywords: 'event calendar month agenda markers dots',
    },
    Gantt: {
      summary:
        'A Gantt chart of project tasks across weeks, with their progress and a line for today.',
      keywords: 'gantt chart project timeline roadmap planning',
    },
    HabitWeek: {
      summary: 'A habit tracker with seven days to check off. Days in a row grow into one bar.',
      keywords: 'habit tracker streak routine weekly goals',
    },
    Countdown: {
      summary: 'Counts the days until a date, for a trip, a deadline or the end of a sale.',
      keywords: 'days until left event timer deadline',
    },
    Clocks: {
      summary:
        'A world clock that shows the time in other places and how far ahead or behind they are.',
      keywords: 'world clock time zone timezone difference',
    },
  },
};

export { dates };
