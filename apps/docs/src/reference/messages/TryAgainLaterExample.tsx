import { useState, type FC } from 'react';

import { Button, TryAgainLater, useToast } from '@everykit/ui';

const WAIT: number = 20_000;

const TryAgainLaterExample: FC = () => {
  const showToast = useToast();
  const [until, setUntil] = useState<number | undefined>(undefined);

  if (until === undefined) {
    return (
      <Button onPress={() => setUntil(Date.now() + WAIT)}>Enter a wrong code five times</Button>
    );
  }

  return (
    <TryAgainLater
      title="Too many wrong codes"
      text="Wait a moment before you try again."
      until={until}
      onRetry={() => setUntil(undefined)}
      secondAction={{ label: 'Get a new code', onPress: () => showToast('Sent to your phone') }}
    />
  );
};

export { TryAgainLaterExample };
