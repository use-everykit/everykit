import { useState, type FC } from 'react';

import { DataChoices, useToast } from '@everykit/ui';

type DataUse = 'account' | 'crashes' | 'tips';

const DataChoicesExample: FC = () => {
  const showToast = useToast();
  const [allowed, setAllowed] = useState<readonly DataUse[]>(['crashes']);

  return (
    <DataChoices
      title="What we may keep"
      text="You can change this at any time. We delete what you turn off within a week."
      parts={[
        {
          value: 'account',
          label: 'Account and orders',
          detail: 'Needed to deliver what you buy.',
          required: true,
        },
        { value: 'crashes', label: 'Crash reports', detail: 'Tells us what broke and where.' },
        { value: 'tips', label: 'Personal tips', detail: 'Based on what you looked at.' },
      ]}
      value={allowed}
      onChange={setAllowed}
      onSave={() => showToast('Your choice is saved')}
    />
  );
};

export { DataChoicesExample };
