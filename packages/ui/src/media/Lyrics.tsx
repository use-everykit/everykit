import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { gapForRing, Pressable, RING_ROOM, Text, useStableHandler } from '../base';
import { indexAt, type Playback } from './playback';

interface LyricsLine {
  /** When it is sung, in seconds. */
  readonly start: number;
  readonly text: string;
}

interface LyricsProps extends Pick<Playback, 'position' | 'onSeek'> {
  /** In the order they are sung. */
  readonly lines: readonly LyricsLine[];
}

interface LineRowProps extends LyricsLine {
  readonly isCurrent: boolean;
  readonly onSeek: (position: number) => void;
}

const LineRow: FC<LineRowProps> = ({ start, text, isCurrent, onSeek }) => (
  <Pressable
    role="button"
    aria-current={isCurrent}
    onPress={() => onSeek(start)}
    style={({ pressed }) => [styles.line, pressed && styles.pressed]}
  >
    <Text
      variant={isCurrent ? 'title' : 'heading'}
      role="presentation"
      color={isCurrent ? 'ink' : 'muted'}
    >
      {text}
    </Text>
  </Pressable>
);

const MemoLineRow = memo(LineRow);

/** Every line can be pressed to go there. */
const Lyrics: FC<LyricsProps> = ({ lines, position, onSeek }) => {
  const seek = useStableHandler(onSeek);
  const current = indexAt(
    lines.map(({ start }) => start),
    position,
  );

  return (
    <View style={styles.lines}>
      {lines.map(({ start, text }, index) => (
        <MemoLineRow
          key={start}
          start={start}
          text={text}
          isCurrent={index === current}
          onSeek={seek}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  lines: { gap: gapForRing(0) },
  line: { ...RING_ROOM, minHeight: 48, justifyContent: 'center', paddingVertical: 4 },
  pressed: { opacity: 0.75 },
});

export { Lyrics, type LyricsLine, type LyricsProps };
