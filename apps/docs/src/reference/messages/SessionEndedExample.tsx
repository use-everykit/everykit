import { type FC } from 'react';

import { SessionEnded, useToast } from '@everykit/ui';

const SessionEndedExample: FC = () => {
  const showToast = useToast();

  return (
    <SessionEnded
      name="Amara Okafor"
      detail="Signed out after 30 days without a visit"
      kept="Your unfinished report is still here."
      icon="face-scan"
      onSignIn={() => showToast('Welcome back, Amara')}
      onSwitch={() => showToast('Opens the sign in page')}
    />
  );
};

export { SessionEndedExample };
