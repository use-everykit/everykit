import { useState, type FC } from 'react';

import { Calendar, type DateRange } from '@everykit/ui';

const CalendarExample: FC = () => {
  const [stay, setStay] = useState<DateRange>({ from: '2027-06-11', until: '2027-06-14' });

  return (
    <Calendar
      mode="range"
      value={stay}
      onChange={setStay}
      min="2027-06-03"
      max="2027-09-30"
      today="2027-06-03"
    />
  );
};

export { CalendarExample };
