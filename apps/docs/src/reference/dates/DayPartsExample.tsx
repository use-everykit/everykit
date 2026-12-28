import { useState, type FC } from 'react';

import { DayParts, type DayPart } from '@everykit/ui';

type Part = 'morning' | 'noon' | 'afternoon' | 'evening';

const PARTS: readonly DayPart<Part>[] = [
  { value: 'morning', label: 'Morning', icon: 'sunrise', from: '08:00', until: '11:00' },
  { value: 'noon', label: 'Noon', icon: 'sun', from: '11:00', until: '14:00' },
  { value: 'afternoon', label: 'Afternoon', icon: 'sunset', from: '14:00', until: '18:00' },
  { value: 'evening', label: 'Evening', icon: 'moon', from: '18:00', until: '21:00' },
];

const DayPartsExample: FC = () => {
  const [parts, setParts] = useState<readonly Part[]>(['evening']);

  return (
    <DayParts
      label="When can we deliver the washing machine?"
      options={PARTS}
      value={parts}
      onChange={setParts}
    />
  );
};

export { DayPartsExample };
