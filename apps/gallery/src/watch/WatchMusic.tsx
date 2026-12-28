import { useState, type FC } from 'react';

import { WatchPlayer } from '@everykit/ui';

import { useText, watchMusicText } from '@/i18n';

import { type WatchPageProps } from './types';

const WatchMusic: FC<WatchPageProps> = ({ onBack }) => {
  const { songs } = useText(watchMusicText);
  const [index, setIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [volume, setVolume] = useState<number>(0.4);
  const song = songs[index];
  if (song === undefined) return null;

  return (
    <WatchPlayer
      title={song.title}
      artist={song.artist}
      isPlaying={isPlaying}
      onPlayingChange={setIsPlaying}
      onPrevious={() => setIndex((index + songs.length - 1) % songs.length)}
      onNext={() => setIndex((index + 1) % songs.length)}
      volume={volume}
      onVolumeChange={setVolume}
      onBack={onBack}
    />
  );
};

export { WatchMusic };
