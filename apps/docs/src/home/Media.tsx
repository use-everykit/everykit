import { useState, type FC } from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

import {
  AudioPlayer,
  Episode,
  Lyrics,
  useTheme,
  VoiceNote,
  type Chapter,
  type LyricsLine,
} from '@everykit/ui';

import { usePlayback } from './usePlayback';

const SONG: number = 198;
const NOTE: number = 21;

const LINES: readonly LyricsLine[] = [
  { start: 12, text: 'We rowed out in the morning' },
  { start: 17, text: 'The water had no wind' },
  { start: 23, text: 'You sang the names of islands' },
  { start: 28, text: 'I kept the lantern lit' },
];

const CHAPTERS: readonly Chapter[] = [
  { id: 'letter', title: 'A letter from the coast', start: 0 },
  { id: 'salt', title: 'How salt is made', start: 310 },
  { id: 'storm', title: 'The winter of the storm', start: 1120 },
];

const LEVELS: readonly number[] = [
  0.2, 0.6, 0.9, 0.7, 0.4, 0.8, 0.5, 0.2, 0.1, 0.5, 0.8, 1, 0.7, 0.4, 0.6, 0.2, 0.3, 0.7, 0.9, 0.5,
  0.8, 0.6, 0.3, 0.2,
];

const Cover: FC = () => {
  const { colors } = useTheme();

  return (
    <Svg width="100%" height="100%" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
      <Circle cx={140} cy={120} r={46} fill={colors.accent} />
      <Path d="M-400 190q150-50 400 0t400 0 400 0v110H-400z" fill={colors.primary} />
    </Svg>
  );
};

const Song: FC = () => {
  const { position, isPlaying, setPosition, setIsPlaying } = usePlayback(64, SONG);
  const [isFavorite, setIsFavorite] = useState<boolean>(true);

  return (
    <AudioPlayer
      picture={<Cover />}
      title="Rowing Home"
      artist="The Harbor Lights"
      position={position}
      duration={SONG}
      isPlaying={isPlaying}
      onPlayingChange={setIsPlaying}
      onSeek={setPosition}
      onPrevious={() => setPosition(0)}
      isFavorite={isFavorite}
      onFavoriteChange={setIsFavorite}
    />
  );
};

const Words: FC = () => {
  const [position, setPosition] = useState<number>(18);

  return <Lyrics lines={LINES} position={position} onSeek={setPosition} />;
};

const Note: FC = () => {
  const { position, isPlaying, setPosition, setIsPlaying } = usePlayback(8, NOTE);
  const [speed, setSpeed] = useState<number>(1);

  return (
    <VoiceNote
      levels={LEVELS}
      position={position}
      duration={NOTE}
      isPlaying={isPlaying}
      onPlayingChange={setIsPlaying}
      onSeek={setPosition}
      speed={speed}
      onSpeedChange={setSpeed}
    />
  );
};

const Podcast: FC = () => {
  const [position, setPosition] = useState<number>(540);

  return (
    <Episode
      title="Salt, wind and patience"
      detail="Slow Food Stories, episode 12"
      chapters={CHAPTERS}
      position={position}
      duration={1980}
      onSeek={setPosition}
    />
  );
};

const Media: FC = () => (
  <div className="showcase">
    <div className="showcase-column">
      <Song />
    </div>
    <div className="showcase-column">
      <Words />
      <Note />
    </div>
    <div className="showcase-column">
      <Podcast />
    </div>
  </div>
);

export { Media };
