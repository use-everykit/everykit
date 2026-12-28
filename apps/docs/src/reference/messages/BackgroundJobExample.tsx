import { useEffect, useState, type FC } from 'react';

import { BackgroundJob } from '@everykit/ui';

const TOTAL: number = 60;

const BackgroundJobExample: FC = () => {
  const [done, setDone] = useState<number>(22);
  const [isPaused, setIsPaused] = useState<boolean>(true);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => setDone((before) => Math.min(TOTAL, before + 1)), 400);
    return (): void => clearInterval(timer);
  }, [isPaused]);

  return (
    <BackgroundJob
      title="Scanning old photos"
      done={done}
      total={TOTAL}
      text={`${done} of ${TOTAL} photos`}
      note="You can close the app. Scanning continues when you open it again."
      paused={isPaused}
      onPause={setIsPaused}
      onCancel={() => {
        setIsPaused(true);
        setDone(0);
      }}
    />
  );
};

export { BackgroundJobExample };
