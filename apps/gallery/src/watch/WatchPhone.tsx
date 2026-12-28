import { useState, type FC } from 'react';

import { WatchButton, WatchCall, WatchScreen } from '@everykit/ui';

import { useText, watchCallText } from '@/i18n';

import { type WatchPageProps } from './types';

const WatchPhone: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchCallText);
  const [isOver, setIsOver] = useState<boolean>(false);
  const [answeredAt, setAnsweredAt] = useState<number>();
  const [isMuted, setIsMuted] = useState<boolean>(false);

  const ringAgain = (): void => {
    setAnsweredAt(undefined);
    setIsMuted(false);
    setIsOver(false);
  };

  if (isOver) {
    return (
      <WatchScreen title={text.title} onBack={onBack}>
        <WatchButton icon="phone-in" onPress={ringAgain}>
          {text.again}
        </WatchButton>
      </WatchScreen>
    );
  }
  return (
    <WatchCall
      name={text.name}
      detail={text.detail}
      answeredAt={answeredAt}
      onAnswer={() => setAnsweredAt(Date.now())}
      onHangUp={() => setIsOver(true)}
      isMuted={isMuted}
      onMutedChange={setIsMuted}
      onBack={onBack}
    />
  );
};

export { WatchPhone };
