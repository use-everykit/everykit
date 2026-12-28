import { type FC } from 'react';

import { AgeCheckExample } from './AgeCheckExample';
import { BirthDateFieldExample } from './BirthDateFieldExample';
import { CalendarExample } from './CalendarExample';
import { ClocksExample } from './ClocksExample';
import { CountdownExample } from './CountdownExample';
import { DateFieldExample } from './DateFieldExample';
import { DateRangeFieldExample } from './DateRangeFieldExample';
import { DayAgendaExample } from './DayAgendaExample';
import { DayPartsExample } from './DayPartsExample';
import { GanttExample } from './GanttExample';
import { HabitWeekExample } from './HabitWeekExample';
import { MonthPlansExample } from './MonthPlansExample';
import { OpeningHoursExample } from './OpeningHoursExample';
import { OpeningHoursFieldExample } from './OpeningHoursFieldExample';
import { QuietHoursExample } from './QuietHoursExample';
import { RepeatRuleExample } from './RepeatRuleExample';
import { SentenceTimeExample } from './SentenceTimeExample';
import { TimeFieldExample } from './TimeFieldExample';
import { TimeGridExample } from './TimeGridExample';
import { TimeSlotsExample } from './TimeSlotsExample';
import { WeekViewExample } from './WeekViewExample';
import { WhenFieldExample } from './WhenFieldExample';

const examples: Readonly<Record<string, FC>> = {
  Calendar: CalendarExample,
  DateField: DateFieldExample,
  DateRangeField: DateRangeFieldExample,
  TimeField: TimeFieldExample,
  TimeGrid: TimeGridExample,
  WhenField: WhenFieldExample,
  BirthDateField: BirthDateFieldExample,
  AgeCheck: AgeCheckExample,
  TimeSlots: TimeSlotsExample,
  DayParts: DayPartsExample,
  RepeatRule: RepeatRuleExample,
  QuietHours: QuietHoursExample,
  SentenceTime: SentenceTimeExample,
  OpeningHours: OpeningHoursExample,
  OpeningHoursField: OpeningHoursFieldExample,
  DayAgenda: DayAgendaExample,
  WeekView: WeekViewExample,
  MonthPlans: MonthPlansExample,
  Gantt: GanttExample,
  HabitWeek: HabitWeekExample,
  Countdown: CountdownExample,
  Clocks: ClocksExample,
};

export { examples };
