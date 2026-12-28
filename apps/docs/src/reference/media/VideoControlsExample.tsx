import { useEffect, useState, type FC } from 'react';
import { Circle, Path, Svg } from 'react-native-svg';

import { useTheme, useToast, VideoControls } from '@everykit/ui';

const DURATION: number = 95;

const Film: FC = () => {
  const { colors } = useTheme();

  return (
    <Svg width="100%" height="100%" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice">
      <Circle cx={215} cy={55} r={24} fill={colors.accent} />
      <Path d="M-100 200 60 60l60 60 40-30 240 110z" fill={colors.line} />
    </Svg>
  );
};

const VideoControlsExample: FC = () => {
  const showToast = useToast();
  const [position, setPosition] = useState<number>(38);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [hasCaptions, setHasCaptions] = useState<boolean>(true);

  // Stands in for the video package that plays the film.
  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => setPosition((at) => Math.min(DURATION, at + 1)), 1000);
    return (): void => clearInterval(timer);
  }, [isPlaying]);

  return (
    <VideoControls
      position={position}
      duration={DURATION}
      isPlaying={isPlaying}
      onPlayingChange={setIsPlaying}
      onSeek={setPosition}
      caption="We left before sunrise."
      hasCaptions={hasCaptions}
      onCaptionsChange={setHasCaptions}
      onFullScreen={() => showToast('Open the film in full screen here')}
    >
      <Film />
    </VideoControls>
  );
};

export { VideoControlsExample };
