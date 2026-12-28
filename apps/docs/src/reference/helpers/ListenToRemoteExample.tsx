import { useEffect, useState, type FC } from 'react';

import { Button, Card, listenToRemote, Text } from '@everykit/ui';

const PHOTOS: readonly string[] = ['The ferry', 'Low tide', 'Nets on the quay', 'Lighthouse'];

const ListenToRemoteExample: FC = () => {
  const [index, setIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(
    () =>
      listenToRemote(({ eventType, eventKeyAction }) => {
        if (eventType === 'playPause' && eventKeyAction !== 0) setIsPlaying((is) => !is);
      }),
    [],
  );

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => setIndex((now) => (now + 1) % PHOTOS.length), 2000);
    return (): void => clearInterval(timer);
  }, [isPlaying]);

  return (
    <Card>
      <Text variant="heading">{PHOTOS[index]}</Text>
      <Text color="muted">{`Photo ${index + 1} of ${PHOTOS.length}`}</Text>
      <Button icon={isPlaying ? 'pause' : 'play'} onPress={() => setIsPlaying(!isPlaying)}>
        {isPlaying ? 'Pause' : 'Play slideshow'}
      </Button>
    </Card>
  );
};

export { ListenToRemoteExample };
