import { type FC } from 'react';

import { DayAgenda, useToast, type AgendaEvent } from '@everykit/ui';

const EVENTS: readonly AgendaEvent[] = [
  { id: 'standup', title: 'Team check-in', from: '09:00', until: '09:30', look: 'tint' },
  { id: 'interview', title: 'Interview, Samira', from: '10:00', until: '11:30', look: 'primary' },
  { id: 'budget', title: 'Budget call', from: '10:30', until: '11:15', look: 'accent' },
  { id: 'lunch', title: 'Lunch with Piet', from: '12:00', until: '13:00' },
];

const DayAgendaExample: FC = () => {
  const showToast = useToast();

  return (
    <DayAgenda
      events={EVENTS}
      from="09:00"
      until="14:00"
      now="11:50"
      onPressEvent={(id) => showToast(EVENTS.find((event) => event.id === id)?.title ?? '')}
    />
  );
};

export { DayAgendaExample };
