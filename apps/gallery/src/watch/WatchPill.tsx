import { useState, type FC } from 'react';

import { WatchMedicine, WatchMessage, WatchScreen } from '@everykit/ui';

import { useText, watchMedicineText } from '@/i18n';

import { type WatchPageProps } from './types';

type Reply = 'taken' | 'later';

const WatchPill: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchMedicineText);
  const [reply, setReply] = useState<Reply>('taken');
  const [isSaid, setIsSaid] = useState<boolean>(false);

  const answer = (next: Reply): void => {
    setReply(next);
    setIsSaid(true);
  };

  return (
    <>
      <WatchScreen onBack={onBack}>
        <WatchMedicine
          title={text.name}
          detail={text.detail}
          time="13:00"
          onTaken={() => answer('taken')}
          onLater={() => answer('later')}
        />
      </WatchScreen>
      <WatchMessage
        open={isSaid}
        onClose={() => setIsSaid(false)}
        variant="done"
        title={text[reply]}
        {...(reply === 'taken' ? { detail: text.next } : { icon: 'clock' })}
      />
    </>
  );
};

export { WatchPill };
