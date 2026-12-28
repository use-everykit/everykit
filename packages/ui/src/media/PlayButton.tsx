import { type FC } from 'react';
import { type StyleProp, type ViewStyle } from 'react-native';

import { IconButton } from '../actions';
import { useLabels } from '../theme';
import { type Playback } from './playback';

interface PlayButtonProps extends Pick<Playback, 'isPlaying' | 'onPlayingChange'> {
  readonly variant?: 'primary' | 'secondary';
  readonly style?: StyleProp<ViewStyle>;
}

const PlayButton: FC<PlayButtonProps> = ({
  isPlaying,
  onPlayingChange,
  variant = 'primary',
  style,
}) => {
  const labels = useLabels();

  return (
    <IconButton
      icon={isPlaying ? 'pause' : 'play'}
      iconVariant="solid"
      label={isPlaying ? labels.pause : labels.play}
      variant={variant}
      onPress={() => onPlayingChange(!isPlaying)}
      style={style}
    />
  );
};

export { PlayButton, type PlayButtonProps };
