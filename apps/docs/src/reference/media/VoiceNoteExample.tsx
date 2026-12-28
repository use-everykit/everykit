import { useEffect, useState, type FC } from 'react';

import { VoiceNote } from '@everykit/ui';

const DURATION: number = 18;

const LEVELS: readonly number[] = [
  0.3, 0.5, 0.8, 0.7, 0.9, 0.4, 0.2, 0.1, 0.4, 0.7, 1, 0.8, 0.5, 0.6, 0.3, 0.1, 0.2, 0.6, 0.9, 0.7,
  0.5, 0.8, 0.4, 0.2,
];

const VoiceNoteExample: FC = () => {
  const [position, setPosition] = useState<number>(6);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(1);

  // Stands in for the audio package that plays the recording.
  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => setPosition((at) => Math.min(DURATION, at + speed / 4)), 250);
    return (): void => clearInterval(timer);
  }, [isPlaying, speed]);

  return (
    <VoiceNote
      levels={LEVELS}
      position={position}
      duration={DURATION}
      isPlaying={isPlaying}
      onPlayingChange={setIsPlaying}
      onSeek={setPosition}
      speed={speed}
      onSpeedChange={setSpeed}
    />
  );
};

export { VoiceNoteExample };
