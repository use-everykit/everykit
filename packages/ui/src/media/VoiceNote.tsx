import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Group, LeftToRight, Text, usePlaceStyle } from '../base';
import { useLabels, useLocale, useTheme } from '../theme';
import { formatSeconds, type Playback } from './playback';
import { PlayButton } from './PlayButton';
import { useSeek } from './useSeek';

interface WaveProps extends Pick<Playback, 'position' | 'duration' | 'onSeek'> {
  /** How loud each part is, from 0 to 1. About 25 fit on a phone. */
  readonly levels: readonly number[];
}

interface VoiceNoteProps extends WaveProps, Playback {
  /** One of 1, 1.5 and 2. */
  readonly speed?: number;
  readonly onSpeedChange?: (speed: number) => void;
}

const SPEEDS: readonly number[] = [1, 1.5, 2];
const LOUDEST: number = 34;
const QUIETEST: number = 4;

interface LevelProps {
  readonly level: number;
  readonly isPlayed: boolean;
}

const Level: FC<LevelProps> = ({ level, isPlayed }) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.level,
        {
          height: Math.max(QUIETEST, level * LOUDEST),
          backgroundColor: isPlayed ? colors.primary : colors.line,
        },
      ]}
    />
  );
};

const MemoLevel = memo(Level);

const Wave: FC<WaveProps> = ({ levels, position, duration, onSeek }) => {
  const { colors } = useTheme();
  const locale = useLocale();
  const place = usePlaceStyle();
  const { ref, position: shown, sliderProps, ring } = useSeek({ position, duration, onSeek });
  const played = duration > 0 ? (shown / duration) * levels.length : 0;

  return (
    <View style={[styles.wave, place, { backgroundColor: colors.surface }]}>
      <View ref={ref} {...sliderProps} style={[styles.levels, ring]}>
        {levels.map((level, index) => (
          <MemoLevel key={index} level={level} isPlayed={index < played} />
        ))}
      </View>
      <Text aria-hidden>{formatSeconds(shown > 0 ? shown : duration, locale)}</Text>
    </View>
  );
};

const VoiceNote: FC<VoiceNoteProps> = ({
  levels,
  position,
  duration,
  isPlaying,
  onPlayingChange,
  onSeek,
  speed = 1,
  onSpeedChange,
}) => {
  const labels = useLabels();

  return (
    <LeftToRight>
      <Group direction="row">
        <PlayButton isPlaying={isPlaying} onPlayingChange={onPlayingChange} style={styles.play} />
        <Wave levels={levels} position={position} duration={duration} onSeek={onSeek} />
        {onSpeedChange !== undefined && (
          <Button
            variant="secondary"
            aria-label={labels.speedIs(speed)}
            onPress={() => onSpeedChange(SPEEDS[SPEEDS.indexOf(speed) + 1] ?? 1)}
            style={styles.speed}
          >
            {labels.speed(speed)}
          </Button>
        )}
      </Group>
    </LeftToRight>
  );
};

const styles = StyleSheet.create({
  play: { minHeight: 62 },
  wave: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14 },
  levels: {
    flex: 1,
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 2,
    userSelect: 'none',
  },
  level: { flex: 1, maxWidth: 4, borderRadius: 2 },
  speed: { minWidth: 62, paddingHorizontal: 6 },
});

export { VoiceNote, type VoiceNoteProps };
