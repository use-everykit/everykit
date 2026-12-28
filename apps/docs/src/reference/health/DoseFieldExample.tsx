import { useState, type FC } from 'react';

import { DoseField, type DoseAmount } from '@everykit/ui';

type MealTime = 'breakfast' | 'lunch' | 'dinner';

const DoseFieldExample: FC = () => {
  const [dose, setDose] = useState<DoseAmount<MealTime>>({
    tablets: 1.5,
    times: ['breakfast', 'dinner'],
  });

  return (
    <DoseField
      times={[
        { value: 'breakfast', label: 'Breakfast' },
        { value: 'lunch', label: 'Lunch' },
        { value: 'dinner', label: 'Dinner' },
      ]}
      value={dose}
      onChange={setDose}
      maxPerDay={4}
    />
  );
};

export { DoseFieldExample };
