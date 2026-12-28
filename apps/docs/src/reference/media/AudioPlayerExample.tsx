import { useEffect, useState, type FC } from 'react';
import { Circle, Path, Svg } from 'react-native-svg';

import { AudioPlayer, useTheme } from '@everykit/ui';

const DURATION: number = 214;

const Cover: FC = () => {
  const { colors } = useTheme();

  return (
    <Svg width="100%" height="100%" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
      <Circle cx={275} cy={130} r={40} fill={colors.accent} />
      <Path d="M-400 200q150-50 400 0t400 0 400 0v100H-400z" fill={colors.primary} />
    </Svg>
  );
};

const AudioPlayerExample: FC = () => {
  const [position, setPosition] = useState<number>(71);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isFavorite, setIsFavorite] = useState<boolean>(true);

  // Stands in for the audio package that plays the song.
  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => setPosition((at) => Math.min(DURATION, at + 1)), 1000);
    return (): void => clearInterval(timer);
  }, [isPlaying]);

  return (
    <AudioPlayer
      picture={<Cover />}
      title="Low Tide"
      artist="The Harbor Lights"
      position={position}
      duration={DURATION}
      isPlaying={isPlaying}
      onPlayingChange={setIsPlaying}
      onSeek={setPosition}
      onPrevious={() => setPosition(0)}
      isFavorite={isFavorite}
      onFavoriteChange={setIsFavorite}
    />
  );
};

export { AudioPlayerExample };
