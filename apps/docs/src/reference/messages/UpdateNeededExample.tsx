import { type FC } from 'react';

import { UpdateNeeded, useToast } from '@everykit/ui';

const UpdateNeededExample: FC = () => {
  const showToast = useToast();

  return (
    <UpdateNeeded
      current="3.8"
      needed="4.1"
      title="Update to keep paying by phone"
      text="Banks stop accepting older versions on May 1."
      onUpdate={() => showToast('Opens the store')}
      secondAction={{ label: 'Pay by card', onPress: () => showToast('Hold your card ready') }}
    />
  );
};

export { UpdateNeededExample };
