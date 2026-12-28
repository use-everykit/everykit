import { useState, type FC } from 'react';

import { TimeSlots } from '@everykit/ui';

const TimeSlotsExample: FC = () => {
  const [time, setTime] = useState<string | undefined>('11:15');

  return (
    <TimeSlots
      label="Haircut with Noor on Thursday"
      value={time}
      onChange={setTime}
      slots={[
        { time: '09:00', disabled: true },
        { time: '09:45' },
        { time: '10:30', disabled: true },
        { time: '11:15' },
        { time: '13:00' },
        { time: '13:45' },
        { time: '15:15', disabled: true },
        { time: '16:00' },
      ]}
    />
  );
};

export { TimeSlotsExample };
