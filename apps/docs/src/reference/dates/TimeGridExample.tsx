import { useState, type FC } from 'react';

import { TimeGrid } from '@everykit/ui';

const TimeGridExample: FC = () => {
  const [departure, setDeparture] = useState<string>('07:40');

  return <TimeGrid value={departure} onChange={setDeparture} />;
};

export { TimeGridExample };
