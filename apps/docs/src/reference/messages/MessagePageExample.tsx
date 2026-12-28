import { type FC } from 'react';

import { Icon, MessagePage, Notice, useToast } from '@everykit/ui';

const MessagePageExample: FC = () => {
  const showToast = useToast();

  return (
    <MessagePage
      top={<Icon name="mail-open" size={56} />}
      title="Check your mail"
      text="We sent a link to nadia@fernhill.example. Open it on this phone to finish."
      action={{ label: 'Open mail', icon: 'mail', onPress: () => showToast('Opens your mail') }}
      secondAction={{ label: 'Send it again', onPress: () => showToast('Sent again') }}
    >
      <Notice icon="clock">The link works for 30 minutes.</Notice>
    </MessagePage>
  );
};

export { MessagePageExample };
