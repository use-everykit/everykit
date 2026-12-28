import { useState, type FC } from 'react';

import { MonthPlans } from '@everykit/ui';

const MonthPlansExample: FC = () => {
  const [month, setMonth] = useState<string>('2027-05');
  const [day, setDay] = useState<string>('2027-05-15');

  return (
    <MonthPlans
      month={month}
      onMonthChange={setMonth}
      plans={{
        '2027-05-04': ['Rent is due'],
        '2027-05-07': ['Parents arrive at 17:40'],
        '2027-05-15': ['Clean the gutters', 'Birthday dinner for Ilse'],
        '2027-05-22': ['Half marathon', 'Return the bike rack'],
        '2027-06-02': ['Car inspection'],
      }}
      value={day}
      onChange={setDay}
    />
  );
};

export { MonthPlansExample };
