import { useState, type FC } from 'react';

import { WatchMessage, WatchNotification, WatchReplies, WatchScreen } from '@everykit/ui';

import { useText, watchNoteText } from '@/i18n';

import { type WatchPageProps } from './types';

type Outcome = 'speaking' | 'sent' | 'snoozed';

const ICONS = { speaking: 'mic', sent: 'send', snoozed: 'clock' } as const;

const WatchNote: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchNoteText);
  const [isReplying, setIsReplying] = useState<boolean>(false);
  const [outcome, setOutcome] = useState<Outcome | null>(null);

  const reply = (): void => {
    setOutcome('sent');
    setIsReplying(false);
  };

  return (
    <>
      {isReplying ? (
        <WatchScreen title={text.from} onBack={() => setIsReplying(false)}>
          <WatchReplies
            replies={text.replies}
            onReply={reply}
            onSpeak={() => setOutcome('speaking')}
          />
        </WatchScreen>
      ) : (
        <WatchNotification
          icon="chat"
          time="13:00"
          title={text.question}
          detail={text.from}
          actions={[
            { label: text.reply, icon: 'reply', onPress: () => setIsReplying(true) },
            { label: text.later, onPress: () => setOutcome('snoozed') },
          ]}
          onBack={onBack}
        />
      )}
      <WatchMessage
        open={outcome !== null}
        variant="done"
        icon={ICONS[outcome ?? 'sent']}
        title={text[outcome ?? 'sent']}
        onClose={() => setOutcome(null)}
      />
    </>
  );
};

export { WatchNote };
