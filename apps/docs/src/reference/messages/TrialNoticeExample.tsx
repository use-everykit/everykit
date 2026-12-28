import { type FC } from 'react';

import { TrialNotice, useToast } from '@everykit/ui';

const TrialNoticeExample: FC = () => {
  const showToast = useToast();

  return (
    <TrialNotice
      length={7}
      daysLeft={3}
      title="Your trial ends on Thursday"
      text="After that it costs $4.99 a month. We take the first payment on April 9."
      onEnd={() => showToast('Your trial has ended')}
      onKeep={() => showToast('You keep the plan')}
    />
  );
};

export { TrialNoticeExample };
