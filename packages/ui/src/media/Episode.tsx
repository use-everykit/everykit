import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, LeftToRight, Pressable, Text, usePlaceStyle, useStableHandler } from '../base';
import { Card } from '../content';
import { useLabels, useLocale, useTheme } from '../theme';
import { formatSeconds, indexAt, type Playback } from './playback';

interface Chapter {
  readonly id: string;
  readonly title: string;
  /** In seconds. The first one starts at 0. */
  readonly start: number;
}

interface EpisodeProps extends Pick<Playback, 'position' | 'duration' | 'onSeek'> {
  readonly title: string;
  /** The name of the show and the number. */
  readonly detail: string;
  readonly chapters: readonly Chapter[];
}

interface ChapterRowProps extends Omit<Chapter, 'id'> {
  readonly isCurrent: boolean;
  readonly onSeek: (position: number) => void;
}

const ChapterRow: FC<ChapterRowProps> = ({ title, start, isCurrent, onSeek }) => {
  const { colors } = useTheme();
  const locale = useLocale();
  const place = usePlaceStyle();
  const weight = isCurrent ? 'semibold' : 'regular';
  const color = isCurrent ? 'onTint' : 'ink';

  return (
    <Pressable
      role="button"
      aria-current={isCurrent}
      onPress={() => onSeek(start)}
      style={({ pressed }) => [
        styles.chapter,
        place,
        { backgroundColor: isCurrent ? colors.tint : colors.surface },
        pressed && styles.pressed,
      ]}
    >
      <Text weight={weight} color={color} style={styles.title}>
        {title}
      </Text>
      <Text weight={weight} color={color}>
        {formatSeconds(start, locale)}
      </Text>
    </Pressable>
  );
};

const MemoChapterRow = memo(ChapterRow);

const Episode: FC<EpisodeProps> = ({ title, detail, chapters, position, duration, onSeek }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const starts = chapters.map(({ start }) => start);
  const seek = useStableHandler(onSeek);
  const current = indexAt(starts, position);

  return (
    <Group>
      <Card>
        <View>
          <Text variant="heading">{title}</Text>
          <Text>{detail}</Text>
        </View>
        <LeftToRight aria-hidden style={styles.bar}>
          {chapters.map(({ id, start }, index) => {
            const length = Math.max(1, (starts[index + 1] ?? duration) - start);
            const played = Math.min(1, Math.max(0, (position - start) / length));
            return (
              <View key={id} style={[styles.part, { flex: length, backgroundColor: colors.tint }]}>
                <View style={{ width: `${played * 100}%`, backgroundColor: colors.primary }} />
              </View>
            );
          })}
        </LeftToRight>
        <Text variant="small" color="muted">
          {labels.positionOf(formatSeconds(position, locale), formatSeconds(duration, locale))}
        </Text>
      </Card>
      {chapters.map((chapter, index) => (
        <MemoChapterRow
          key={chapter.id}
          title={chapter.title}
          start={chapter.start}
          isCurrent={index === current}
          onSeek={seek}
        />
      ))}
    </Group>
  );
};

const styles = StyleSheet.create({
  bar: { height: 16, flexDirection: 'row', gap: 3, overflow: 'hidden', borderRadius: 8 },
  part: { flexDirection: 'row', overflow: 'hidden', borderRadius: 3 },
  chapter: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  title: { flex: 1 },
  pressed: { opacity: 0.75 },
});

export { Episode, type Chapter, type EpisodeProps };
