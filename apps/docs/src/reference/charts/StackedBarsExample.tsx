import { useState, type FC } from 'react';

import { StackedBars } from '@everykit/ui';

type Month = 'jan' | 'feb' | 'mar' | 'apr';

const StackedBarsExample: FC = () => {
  const [month, setMonth] = useState<Month>('mar');

  return (
    <StackedBars
      label="Electricity by month"
      parts={['Heat pump', 'Car', 'Everything else']}
      bars={[
        { value: 'jan', label: 'Jan', amounts: [410, 120, 180] },
        { value: 'feb', label: 'Feb', amounts: [365, 135, 170] },
        { value: 'mar', label: 'Mar', amounts: [240, 150, 175] },
        { value: 'apr', label: 'Apr', amounts: [130, 140, 160] },
      ]}
      value={month}
      onChange={setMonth}
      format={(amount) => `${amount} kWh`}
      formatTotal={String}
    />
  );
};

export { StackedBarsExample };
