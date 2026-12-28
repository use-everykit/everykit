import { useState, type FC } from 'react';

import { DaylightArc } from '@everykit/ui';

const DaylightArcExample: FC = () => {
  const [time, setTime] = useState<string>('15:20');

  return <DaylightArc sunrise="07:24" sunset="18:06" value={time} onChange={setTime} />;
};

export { DaylightArcExample };
