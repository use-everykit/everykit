import { useState, type FC } from 'react';

import { WeekView, type WeekEvent } from '@everykit/ui';

const EVENTS: readonly WeekEvent[] = [
  {
    id: 'choir',
    title: 'Choir practice',
    day: '2027-03-01',
    from: '19:00',
    until: '21:00',
    icon: 'music',
    look: 'accent',
  },
  {
    id: 'dentist',
    title: 'Dentist',
    day: '2027-03-03',
    from: '09:00',
    until: '11:00',
    icon: 'tooth',
  },
  {
    id: 'train',
    title: 'Train to Ghent',
    day: '2027-03-05',
    from: '15:00',
    until: '18:30',
    icon: 'train',
    look: 'primary',
  },
  {
    id: 'market',
    title: 'Flea market',
    day: '2027-03-06',
    from: '10:00',
    until: '14:00',
    icon: 'bag',
  },
];

const WeekViewExample: FC = () => {
  const [event, setEvent] = useState<string>('train');

  return (
    <WeekView
      start="2027-03-01"
      today="2027-03-02"
      events={EVENTS}
      value={event}
      onChange={setEvent}
    />
  );
};

export { WeekViewExample };
