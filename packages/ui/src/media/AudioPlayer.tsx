import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { IconButton } from '../actions';
import { Group, LeftToRight, Text, usePlaceStyle } from '../base';
import { Card } from '../content';
import { useLabels, useLocale, useTheme } from '../theme';
import { formatSeconds, type Playback } from './playback';
import { PlayButton } from './PlayButton';
import { SeekBar } from './SeekBar';
import { useSeek } from './useSeek';

interface AudioPlayerProps extends Playback {
  /** Fills the box it is in. */
  readonly picture: ReactNode;
  readonly title: string;
  readonly artist: string;
  readonly isFavorite?: boolean;
  /** Shows a heart. */
  readonly onFavoriteChange?: (isFavorite: boolean) => void;
  readonly onPrevious: () => void;
}

const SKIP: number = 15;

const Cover: FC<Pick<AudioPlayerProps, 'picture'>> = ({ picture }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return <View style={[styles.cover, place, { backgroundColor: colors.tint }]}>{picture}</View>;
};

const AudioPlayer: FC<AudioPlayerProps> = ({
  picture,
  title,
  artist,
  isFavorite = false,
  onFavoriteChange,
  onPrevious,
  position,
  duration,
  isPlaying,
  onPlayingChange,
  onSeek,
}) => {
  const labels = useLabels();
  const locale = useLocale();
  const seek = useSeek({ position, duration, onSeek });

  return (
    <Group>
      <Cover picture={picture} />
      <Card style={styles.details}>
        <View style={styles.header}>
          <View style={styles.names}>
            <Text variant="heading">{title}</Text>
            <Text variant="small" color="muted">
              {artist}
            </Text>
          </View>
          {onFavoriteChange !== undefined && (
            <IconButton
              icon="heart"
              iconVariant={isFavorite ? 'solid' : 'line'}
              label={labels.favorite}
              aria-pressed={isFavorite}
              variant="plain"
              onPress={() => onFavoriteChange(!isFavorite)}
            />
          )}
        </View>
        <SeekBar seek={seek} duration={duration} />
        <LeftToRight aria-hidden style={styles.times}>
          <Text variant="small">{formatSeconds(seek.position, locale)}</Text>
          <Text variant="small">{`\u2212${formatSeconds(duration - seek.position, locale)}`}</Text>
        </LeftToRight>
      </Card>
      <LeftToRight>
        <Group direction="row">
          <IconButton
            icon="skip-back"
            iconVariant="solid"
            label={labels.previousTrack}
            onPress={onPrevious}
            style={styles.button}
          />
          <PlayButton isPlaying={isPlaying} onPlayingChange={onPlayingChange} style={styles.play} />
          <IconButton
            icon="forward-15"
            label={labels.forward15}
            onPress={() => onSeek(Math.min(duration, position + SKIP))}
            style={styles.button}
          />
        </Group>
      </LeftToRight>
    </Group>
  );
};

const styles = StyleSheet.create({
  cover: { height: 230, overflow: 'hidden' },
  details: { gap: 2, paddingHorizontal: 16, paddingVertical: 12 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  names: { flex: 1 },
  times: { flexDirection: 'row', justifyContent: 'space-between' },
  button: { flex: 1 },
  play: { flex: 1.5 },
});

export { AudioPlayer, type AudioPlayerProps };
