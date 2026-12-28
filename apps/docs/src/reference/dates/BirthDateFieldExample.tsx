import { useState, type FC } from 'react';

import { BirthDateField } from '@everykit/ui';

const BirthDateFieldExample: FC = () => {
  const [birthDate, setBirthDate] = useState<string | undefined>('1994-08-17');

  return (
    <BirthDateField
      label="Date of birth"
      value={birthDate}
      onChange={setBirthDate}
      minAge={18}
      today="2027-01-14"
    />
  );
};

export { BirthDateFieldExample };
