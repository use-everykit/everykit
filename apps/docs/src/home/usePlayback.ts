import { useEffect, useState } from 'react';

interface Playback {
  readonly position: number;
  readonly isPlaying: boolean;
  readonly setPosition: (position: number) => void;
  readonly setIsPlaying: (isPlaying: boolean) => void;
}

/** Stands in for the audio package of an app. */
const usePlayback = (start: number, duration: number): Playback => {
  const [position, setPosition] = useState<number>(start);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => setPosition((at) => Math.min(duration, at + 1)), 1000);
    return (): void => clearInterval(timer);
  }, [isPlaying, duration]);

  return { position, isPlaying, setPosition, setIsPlaying };
};

export { usePlayback };
