import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { IconButton } from '../actions';
import { gapForRing, Group, Pressable, Text, usePlaceStyle } from '../base';
import { Card } from '../content';
import { Icon } from '../icons';
import { useLabels, useLocale, useTheme } from '../theme';
import { PictureBox } from './PictureBox';
import { formatSeconds, type Playback } from './playback';
import { SeekBar } from './SeekBar';
import { useSeek } from './useSeek';

interface ScreenProps extends Pick<Playback, 'isPlaying' | 'onPlayingChange'> {
  /** The view that shows the film. It fills the box it is in, which is 3 to 2, or wider in a wide window. */
  readonly children: ReactNode;
  /** What is said now. */
  readonly caption?: string | undefined;
}

interface VideoControlsProps extends ScreenProps, Playback {
  readonly hasCaptions?: boolean;
  /** Leave it out when there are none. */
  readonly onCaptionsChange?: (hasCaptions: boolean) => void;
  readonly onFullScreen: () => void;
}

const Screen: FC<ScreenProps> = ({ children, caption, isPlaying, onPlayingChange }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const place = usePlaceStyle();

  return (
    <Pressable
      role="button"
      aria-label={isPlaying ? labels.pause : labels.play}
      onPress={() => onPlayingChange(!isPlaying)}
      style={[styles.screen, place, { backgroundColor: colors.tint }]}
    >
      <PictureBox ratio={3 / 2} />
      <View style={styles.film}>{children}</View>
      {!isPlaying && (
        <View style={styles.middle}>
          <View style={[styles.play, { backgroundColor: colors.ink }]}>
            <Icon name="play" variant="solid" size={32} color="canvas" />
          </View>
        </View>
      )}
      {caption !== undefined && (
        <View style={styles.bottom}>
          <View style={[styles.caption, { backgroundColor: colors.ink }]}>
            <Text color="canvas" maxFontSizeMultiplier={1.4} style={styles.words}>
              {caption}
            </Text>
          </View>
        </View>
      )}
    </Pressable>
  );
};

const VideoControls: FC<VideoControlsProps> = ({
  children,
  caption,
  hasCaptions = false,
  onCaptionsChange,
  onFullScreen,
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
      <Screen
        caption={hasCaptions ? caption : undefined}
        isPlaying={isPlaying}
        onPlayingChange={onPlayingChange}
      >
        {children}
      </Screen>
      <Card style={styles.controls}>
        <SeekBar seek={seek} duration={duration} />
        <View style={styles.row}>
          <Text aria-hidden style={styles.time}>
            {labels.positionOf(
              formatSeconds(seek.position, locale),
              formatSeconds(duration, locale),
            )}
          </Text>
          {onCaptionsChange !== undefined && (
            <IconButton
              icon="captions"
              label={labels.captions}
              aria-pressed={hasCaptions}
              size="small"
              variant={hasCaptions ? 'secondary' : 'plain'}
              onPress={() => onCaptionsChange(!hasCaptions)}
            />
          )}
          <IconButton
            icon="expand"
            label={labels.fullScreen}
            size="small"
            variant="plain"
            onPress={onFullScreen}
          />
        </View>
      </Card>
    </Group>
  );
};

const styles = StyleSheet.create({
  screen: { overflow: 'hidden' },
  film: StyleSheet.absoluteFill,
  middle: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  play: {
    width: 72,
    height: 72,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 24,
  },
  bottom: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: 10,
  },
  caption: { borderRadius: 8, paddingHorizontal: 11, paddingVertical: 4 },
  words: { textAlign: 'center' },
  controls: { gap: gapForRing(2), paddingHorizontal: 16, paddingVertical: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  time: { flex: 1 },
});

export { VideoControls, type VideoControlsProps };
