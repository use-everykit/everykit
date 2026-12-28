import { type FC } from 'react';

import { LimitReached, useToast } from '@everykit/ui';

const LimitReachedExample: FC = () => {
  const showToast = useToast();

  return (
    <LimitReached
      icon="folder"
      limit={4}
      title="Four projects are free"
      text="With the studio plan you can have as many as you like."
      action={{ label: 'See the studio plan', onPress: () => showToast('Opens the plans') }}
      secondAction={{ label: 'Archive a project', onPress: () => showToast('Choose a project') }}
    />
  );
};

export { LimitReachedExample };
