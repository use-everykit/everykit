import { useState, type FC } from 'react';

import { WhenField } from '@everykit/ui';

const WhenFieldExample: FC = () => {
  const [when, setWhen] = useState<string | undefined>('2027-02-05T09:00');

  return (
    <WhenField
      label="Remind me to call the landlord"
      value={when}
      onChange={setWhen}
      picks={[
        { value: '2027-02-04T18:00', label: 'Tonight' },
        { value: '2027-02-05T09:00', label: 'Tomorrow morning' },
        { value: '2027-02-08T09:00', label: 'Next Monday' },
      ]}
      min="2027-02-04"
      today="2027-02-04"
    />
  );
};

export { WhenFieldExample };
