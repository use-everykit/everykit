import { useState, type FC } from 'react';

import { DateRangeField, type DateRange } from '@everykit/ui';

const DateRangeFieldExample: FC = () => {
  const [stay, setStay] = useState<DateRange>({ from: '2027-05-21', until: '2027-05-24' });

  return (
    <DateRangeField
      names={['Check in', 'Check out']}
      value={stay}
      onChange={setStay}
      min="2027-05-18"
      max="2027-08-31"
    />
  );
};

export { DateRangeFieldExample };
