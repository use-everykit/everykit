import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { gapForRing, Group, LeftToRight, Text, usePlaceStyle } from '../base';
import { Tappable } from '../content';
import { useTheme } from '../theme';
import { type Playback } from './playback';
import { PlayButton } from './PlayButton';

interface NowPlayingProps {
  /** Fills the box it is in. */
  readonly picture: ReactNode;
  readonly title: string;
  readonly artist: string;
  /** Opens the large player. */
  readonly onOpen?: () => void;
}

interface MiniPlayerProps extends NowPlayingProps, Omit<Playback, 'onSeek'> {}

const NowPlaying: FC<NowPlayingProps> = ({ picture, title, artist, onOpen }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <Tappable onPress={onOpen} style={[styles.song, place, { backgroundColor: colors.surface }]}>
      <View style={[styles.picture, { backgroundColor: colors.tint }]}>{picture}</View>
      <View style={styles.names}>
        <Text>{title}</Text>
        <Text variant="small" color="muted">
          {artist}
        </Text>
      </View>
    </Tappable>
  );
};

/** Sits above the tab bar while something plays. */
const MiniPlayer: FC<MiniPlayerProps> = ({
  position,
  duration,
  isPlaying,
  onPlayingChange,
  ...songProps
}) => {
  const { colors } = useTheme();
  const share = duration > 0 ? Math.min(1, position / duration) : 0;

  return (
    <View style={styles.player}>
      <Group direction="row">
        <NowPlaying {...songProps} />
        <PlayButton
          isPlaying={isPlaying}
          onPlayingChange={onPlayingChange}
          variant="secondary"
          style={styles.play}
        />
      </Group>
      <LeftToRight aria-hidden style={[styles.thread, { backgroundColor: colors.tint }]}>
        <View style={{ width: `${share * 100}%`, backgroundColor: colors.primary }} />
      </LeftToRight>
    </View>
  );
};

const styles = StyleSheet.create({
  player: { gap: gapForRing(3) },
  song: {
    flex: 1,
    minHeight: 68,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'center',
    alignItems: 'center',
    columnGap: 14,
    rowGap: 8,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  picture: { width: 44, height: 44, overflow: 'hidden', borderRadius: 12 },
  names: { flexGrow: 1, flexShrink: 1, flexBasis: 64 },
  play: { width: 68 },
  thread: { height: 4, flexDirection: 'row', overflow: 'hidden', borderRadius: 2 },
});

export { MiniPlayer, type MiniPlayerProps };
