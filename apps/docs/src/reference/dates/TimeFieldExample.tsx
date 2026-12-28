import { useState, type FC } from 'react';

import { TimeField } from '@everykit/ui';

const TimeFieldExample: FC = () => {
  const [time, setTime] = useState<string | undefined>('18:30');

  return (
    <TimeField
      label="Dinner"
      hint="The kitchen closes at half past nine."
      value={time}
      onChange={setTime}
      step={15}
    />
  );
};

export { TimeFieldExample };
