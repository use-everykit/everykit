import { useState, type FC } from 'react';

import { MedicineDay, type DoseGroup } from '@everykit/ui';

const GROUPS: readonly DoseGroup[] = [
  {
    title: 'Morning',
    icon: 'sunrise',
    doses: [
      { id: 'iron', name: 'Iron 50 mg', detail: '1 tablet, before breakfast', time: '07:00' },
      { id: 'pressure', name: 'Ramipril 5 mg', detail: '1 tablet with water', time: '08:30' },
    ],
  },
  {
    title: 'Evening',
    icon: 'moon',
    doses: [{ id: 'drops', name: 'Eye drops', detail: '1 drop in each eye', time: '21:30' }],
  },
];

const MedicineDayExample: FC = () => {
  const [taken, setTaken] = useState<readonly string[]>(['iron']);

  return <MedicineDay groups={GROUPS} value={taken} onChange={setTaken} />;
};

export { MedicineDayExample };
