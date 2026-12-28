import { useState, type FC } from 'react';

import { UnitField } from '@everykit/ui';

const KILOMETERS_PER_MILE: number = 1.609344;

const UnitFieldExample: FC = () => {
  const [miles, setMiles] = useState<number | undefined>(26.2);

  return (
    <UnitField
      label="Distance"
      units={['Miles', 'Kilometers']}
      value={miles}
      onChange={setMiles}
      convert={(distance) => distance * KILOMETERS_PER_MILE}
      convertBack={(distance) => distance / KILOMETERS_PER_MILE}
    />
  );
};

export { UnitFieldExample };
