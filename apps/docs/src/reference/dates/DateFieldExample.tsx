import { useState, type FC } from 'react';

import { DateField } from '@everykit/ui';

const isSunday = (day: string): boolean => new Date(day).getUTCDay() === 0;

const DateFieldExample: FC = () => {
  const [pickup, setPickup] = useState<string | undefined>(undefined);

  return (
    <DateField
      label="Pick up your order"
      hint="We are closed on Sundays."
      value={pickup}
      onChange={setPickup}
      min="2027-03-02"
      max="2027-04-30"
      isDisabled={isSunday}
      today="2027-03-02"
    />
  );
};

export { DateFieldExample };
