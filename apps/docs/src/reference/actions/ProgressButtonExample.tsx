import { useEffect, useState, type FC } from 'react';

import { ProgressButton } from '@everykit/ui';

const ProgressButtonExample: FC = () => {
  const [percent, setPercent] = useState<number>(35);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const isDone = percent === 100;

  useEffect((): (() => void) | undefined => {
    if (!isRunning || isDone) return undefined;
    const timer = setInterval(() => setPercent((now) => Math.min(100, now + 5)), 250);
    return (): void => clearInterval(timer);
  }, [isRunning, isDone]);

  const press = (): void => {
    if (isDone) setPercent(0);
    setIsRunning(isDone || !isRunning);
  };

  return (
    <ProgressButton
      progress={percent / 100}
      icon={isRunning ? 'pause' : 'download'}
      onPress={press}
      {...(isDone && { detail: '84 MB' })}
    >
      {isDone ? 'Map of Lisbon saved' : isRunning ? 'Downloading' : 'Download the map'}
    </ProgressButton>
  );
};

export { ProgressButtonExample };
