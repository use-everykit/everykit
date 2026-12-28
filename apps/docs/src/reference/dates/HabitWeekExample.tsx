import { useState, type FC } from 'react';

import { HabitWeek, type Habit } from '@everykit/ui';

const HABITS: readonly Habit[] = [
  { id: 'stretch', name: 'Stretch for ten minutes', icon: 'yoga' },
  { id: 'spanish', name: 'Practice Spanish', icon: 'translate' },
];

const HabitWeekExample: FC = () => {
  const [done, setDone] = useState<Readonly<Record<string, readonly string[]>>>({
    stretch: ['2027-01-11', '2027-01-12', '2027-01-13'],
    spanish: ['2027-01-11', '2027-01-13'],
  });

  const toggle = (id: string, day: string): void => {
    const days = done[id] ?? [];
    setDone({
      ...done,
      [id]: days.includes(day) ? days.filter((other) => other !== day) : [...days, day],
    });
  };

  return <HabitWeek start="2027-01-11" habits={HABITS} done={done} onToggle={toggle} />;
};

export { HabitWeekExample };
