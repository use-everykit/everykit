import { useState, type FC } from 'react';

import { QuietHours, type TimeRange } from '@everykit/ui';

const QuietHoursExample: FC = () => {
  const [quiet, setQuiet] = useState<TimeRange>({ from: '22:30', until: '06:45' });

  return <QuietHours value={quiet} onChange={setQuiet} />;
};

export { QuietHoursExample };
