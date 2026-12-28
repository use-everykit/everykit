import { useState, type FC } from 'react';

import { WatchButton, WatchList, WatchMessage, WatchScreen } from '@everykit/ui';

import { useText, watchMessagesText } from '@/i18n';

import { type WatchPageProps } from './types';

type Sent = 'pay' | 'send' | 'ticket' | 'unlock';

const WatchMessages: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchMessagesText);
  const [sent, setSent] = useState<Sent | null>(null);
  const close = (): void => setSent(null);

  return (
    <>
      <WatchScreen showsTime title={text.title} onBack={onBack}>
        <WatchList>
          <WatchButton icon="cup" onPress={() => setSent('pay')}>
            {text.pay}
          </WatchButton>
          <WatchButton variant="secondary" icon="location-arrow" onPress={() => setSent('send')}>
            {text.send}
          </WatchButton>
          <WatchButton variant="secondary" icon="ticket" onPress={() => setSent('ticket')}>
            {text.ticket}
          </WatchButton>
          <WatchButton variant="secondary" icon="bike" onPress={() => setSent('unlock')}>
            {text.unlock}
          </WatchButton>
        </WatchList>
      </WatchScreen>
      <WatchMessage
        open={sent === 'pay'}
        variant="done"
        title={text.paid}
        detail={text.paidDetail}
        onClose={close}
      />
      <WatchMessage
        open={sent === 'send'}
        variant="done"
        icon="location-arrow"
        title={text.sent}
        onClose={close}
      />
      <WatchMessage
        open={sent === 'ticket'}
        variant="failed"
        title={text.ticketFailed}
        detail={text.ticketDetail}
        onClose={close}
        onRetry={close}
      />
      <WatchMessage
        open={sent === 'unlock'}
        variant="failed"
        icon="lock"
        title={text.unlockFailed}
        onClose={close}
      />
    </>
  );
};

export { WatchMessages };
