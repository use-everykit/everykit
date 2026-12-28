import { useState, type FC } from 'react';

import { OpeningHoursField, type WeekHours } from '@everykit/ui';

const OpeningHoursFieldExample: FC = () => {
  const [hours, setHours] = useState<WeekHours>({
    mon: [{ from: '10:00', until: '18:00' }],
    tue: [{ from: '10:00', until: '18:00' }],
    wed: [{ from: '10:00', until: '18:00' }],
    thu: [{ from: '10:00', until: '20:00' }],
    fri: [{ from: '10:00', until: '20:00' }],
    sat: [{ from: '11:00', until: '16:00' }],
    sun: [],
  });

  return <OpeningHoursField value={hours} onChange={setHours} />;
};

export { OpeningHoursFieldExample };
