import { useState, type FC } from 'react';

import {
  Checkbox,
  DayAgenda,
  Gantt,
  HabitWeek,
  MonthPlans,
  OpeningHours,
  OpeningHoursField,
  QuietHours,
  RepeatRule,
  useToast,
  WeekView,
  type Repeat,
  type TimeRange,
  type WeekHours,
} from '@everykit/ui';

import { Page, Section } from '@/components';
import { homeText, scheduleText, useText } from '@/i18n';

const FRIDAY = [
  { id: 'round', from: '09:00', until: '10:00', look: 'tint' },
  { id: 'call', from: '10:00', until: '11:15', look: 'accent' },
  { id: 'physio', from: '10:30', until: '12:00', look: 'primary' },
  { id: 'lunch', from: '12:45', until: '13:45' },
] as const;

const SHIFT = { kind: 'shift', icon: 'stethoscope', from: '13:00', until: '17:00' } as const;

const WEEK = [
  {
    kind: 'swim',
    day: '2027-01-11',
    from: '09:00',
    until: '12:00',
    icon: 'drop',
    look: 'primary',
  },
  { day: '2027-01-12', ...SHIFT },
  {
    kind: 'dentist',
    day: '2027-01-13',
    from: '09:00',
    until: '11:00',
    icon: 'tooth',
    look: 'accent',
  },
  { day: '2027-01-13', ...SHIFT },
  { day: '2027-01-14', ...SHIFT },
  {
    kind: 'dinner',
    day: '2027-01-15',
    from: '18:00',
    until: '21:00',
    icon: 'fork-knife',
    look: 'accent',
  },
  {
    kind: 'train',
    day: '2027-01-16',
    from: '08:00',
    until: '14:00',
    icon: 'train',
    look: 'primary',
  },
  {
    kind: 'walk',
    day: '2027-01-17',
    from: '10:00',
    until: '13:00',
    icon: 'walk',
    look: 'primary',
  },
] as const;

const HABITS = [
  { id: 'phone', icon: 'sleep' },
  { id: 'read', icon: 'book' },
  { id: 'water', icon: 'leaf' },
] as const;

const KITCHEN = [
  { id: 'strip', from: '2027-01-04', until: '2027-01-13', done: 1 },
  { id: 'pipes', from: '2027-01-14', until: '2027-01-27', done: 1 },
  { id: 'plaster', from: '2027-01-28', until: '2027-02-07', done: 0.6 },
  { id: 'tiles', from: '2027-02-08', until: '2027-02-20', done: 0 },
  { id: 'sink', from: '2027-02-18', until: '2027-02-28', done: 0 },
] as const;

const MORNING_AND_AFTERNOON: readonly TimeRange[] = [
  { from: '09:00', until: '13:00' },
  { from: '15:00', until: '19:00' },
];

const POTTERY_SHOP: WeekHours = {
  mon: [],
  tue: MORNING_AND_AFTERNOON,
  wed: MORNING_AND_AFTERNOON,
  thu: MORNING_AND_AFTERNOON,
  fri: [{ from: '09:00', until: '18:00' }],
  sat: [{ from: '10:00', until: '14:00' }],
  sun: [],
};

const BAKERY: WeekHours = {
  mon: [{ from: '07:00', until: '15:00' }],
  tue: [{ from: '07:00', until: '18:00' }],
  wed: [{ from: '07:00', until: '18:00' }],
  thu: [{ from: '07:00', until: '18:00' }],
  fri: [{ from: '06:30', until: '19:00' }],
  sat: [{ from: '08:00', until: '13:00' }],
  sun: [],
};

const Agenda: FC = () => {
  const { agenda: text } = useText(scheduleText);
  const showToast = useToast();
  const events = FRIDAY.map((event) => ({ ...event, title: text[event.id] }));

  return (
    <DayAgenda
      events={events}
      from="09:00"
      until="14:00"
      now="11:33"
      onPressEvent={(id) => showToast(events.find((event) => event.id === id)?.title ?? id)}
    />
  );
};

const Week: FC = () => {
  const { week: text } = useText(scheduleText);
  const [event, setEvent] = useState<string>('dinner 2027-01-15');

  return (
    <WeekView
      start="2027-01-11"
      today="2027-01-14"
      events={WEEK.map(({ kind, ...times }) => ({
        ...times,
        id: `${kind} ${times.day}`,
        title: text[kind],
      }))}
      value={event}
      onChange={setEvent}
    />
  );
};

const February: FC = () => {
  const { month: text } = useText(scheduleText);
  const [month, setMonth] = useState<string>('2027-02');
  const [day, setDay] = useState<string>('2027-02-14');

  return (
    <MonthPlans
      month={month}
      onMonthChange={setMonth}
      plans={{
        '2027-02-03': [text.parents],
        '2027-02-06': [text.snow, text.skis],
        '2027-02-11': [text.blood],
        '2027-02-14': [text.grandpa, text.cake, text.train],
        '2027-02-20': [text.choir],
        '2027-02-24': [text.rent],
        '2027-02-27': [text.choir],
      }}
      value={day}
      onChange={setDay}
    />
  );
};

const ScheduleScreen: FC = () => {
  const { pages } = useText(homeText);
  const text = useText(scheduleText);
  const [done, setDone] = useState<Readonly<Record<string, readonly string[]>>>({
    phone: ['2027-01-11', '2027-01-12', '2027-01-13', '2027-01-15', '2027-01-16'],
    read: ['2027-01-12', '2027-01-13', '2027-01-14', '2027-01-15', '2027-01-16'],
    water: ['2027-01-11', '2027-01-13', '2027-01-15'],
  });
  const [bins, setBins] = useState<Repeat>({ every: 2, unit: 'week', on: ['tue', 'thu'] });
  const [hours, setHours] = useState<WeekHours>(BAKERY);
  const [quiet, setQuiet] = useState<TimeRange>({ from: '22:00', until: '07:00' });
  const [letsMotherThrough, setLetsMotherThrough] = useState<boolean>(true);

  const toggleHabit = (id: string, toggled: string): void => {
    const days = done[id] ?? [];
    setDone({
      ...done,
      [id]: days.includes(toggled) ? days.filter((other) => other !== toggled) : [...days, toggled],
    });
  };

  return (
    <Page title={pages.schedule}>
      <Section title={text.agenda.title}>
        <Agenda />
      </Section>
      <Section title={text.week.title}>
        <Week />
      </Section>
      <Section title={text.month.title}>
        <February />
      </Section>
      <Section title={text.kitchen.title}>
        <Gantt
          tasks={KITCHEN.map((task) => ({ ...task, name: text.kitchen[task.id] }))}
          start="2027-01-04"
          weeks={8}
          today="2027-02-04"
        />
      </Section>
      <Section title={text.habits.title}>
        <HabitWeek
          start="2027-01-11"
          habits={HABITS.map((habit) => ({ ...habit, name: text.habits[habit.id] }))}
          done={done}
          onToggle={toggleHabit}
        />
      </Section>
      <Section title={text.repeat}>
        <RepeatRule value={bins} onChange={setBins} today="2027-01-04" />
      </Section>
      <Section title={text.hours}>
        <OpeningHours hours={POTTERY_SHOP} now="2027-01-15T14:20" />
      </Section>
      <Section title={text.closedNow}>
        <OpeningHours
          hours={{ ...POTTERY_SHOP, sat: [{ from: '20:00', until: '02:00' }] }}
          now="2027-01-12T13:40"
          weekStart="sun"
        />
      </Section>
      <Section title={text.editHours}>
        <OpeningHoursField value={hours} onChange={setHours} />
      </Section>
      <Section title={text.quiet.title}>
        <QuietHours value={quiet} onChange={setQuiet} />
        <Checkbox checked={letsMotherThrough} onChange={setLetsMotherThrough}>
          {text.quiet.mother}
        </Checkbox>
      </Section>
    </Page>
  );
};

export { ScheduleScreen as default };
