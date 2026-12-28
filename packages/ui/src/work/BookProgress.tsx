import { type FC } from 'react';
import { Image, StyleSheet, View, type ImageSourcePropType } from 'react-native';

import { Text, useRoom } from '../base';
import { SliderTrack } from '../choices';
import { useLabels, useTheme } from '../theme';

interface BookProgressProps {
  readonly title: string;
  readonly author: string;
  /** How many pages it has. */
  readonly pages: number;
  /** The one that people are on. */
  readonly page: number;
  readonly onChange: (page: number) => void;
  /** What people read in an evening, to tell how long it still takes. */
  readonly pagesPerEvening?: number;
  /** The title and the author on a plain cover when left out. */
  readonly cover?: ImageSourcePropType;
}

type CoverProps = Pick<BookProgressProps, 'title' | 'author' | 'cover'>;

const STACK_BELOW: number = 250;

const Cover: FC<CoverProps> = ({ title, author, cover }) => {
  const { colors } = useTheme();

  if (cover !== undefined) return <Image source={cover} style={styles.cover} />;

  return (
    <View aria-hidden style={[styles.cover, styles.plain, { backgroundColor: colors.primary }]}>
      <View style={[styles.spine, { backgroundColor: colors.onPrimary }]} />
      <Text weight="semibold" color="onPrimary" allowFontScaling={false} style={styles.coverTitle}>
        {title}
      </Text>
      <Text color="onPrimary" allowFontScaling={false} style={styles.coverAuthor}>
        {author}
      </Text>
    </View>
  );
};

const BookProgress: FC<BookProgressProps> = ({
  title,
  author,
  pages,
  page,
  onChange,
  pagesPerEvening = 0,
  cover,
}) => {
  const labels = useLabels();
  const { room, onLayout } = useRoom();
  const isRow = room >= STACK_BELOW;
  const left = pages - page;

  const remaining = (): string => {
    if (left === 0) return labels.finished;
    return pagesPerEvening <= 0
      ? labels.pagesLeft(left)
      : labels.pagesLeftFor(left, Math.max(1, Math.round(left / pagesPerEvening)));
  };

  return (
    <View onLayout={onLayout} style={styles.all}>
      <View style={[styles.book, isRow && styles.row]}>
        <Cover title={title} author={author} {...(cover !== undefined && { cover })} />
        <View style={isRow && styles.text}>
          <Text variant="heading">{title}</Text>
          <Text variant="small" color="muted">
            {author}
          </Text>
          <Text variant="title" role="none" style={styles.page}>
            {labels.pageNumber(page)}
          </Text>
          <Text variant="small" color="muted">
            {remaining()}
          </Text>
        </View>
      </View>
      <SliderTrack
        label={labels.youAreOnPage}
        value={page}
        text={labels.pageNumber(page)}
        scale={{ min: 1, max: pages, step: 1 }}
        onChange={onChange}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  all: { gap: 10 },
  book: { gap: 18 },
  row: { flexDirection: 'row', alignItems: 'center' },
  text: { flex: 1 },
  page: { marginTop: 10 },
  cover: {
    width: 122,
    height: 176,
    borderTopStartRadius: 4,
    borderBottomStartRadius: 4,
    borderTopEndRadius: 10,
    borderBottomEndRadius: 10,
  },
  plain: {
    justifyContent: 'space-between',
    overflow: 'hidden',
    paddingStart: 18,
    paddingEnd: 12,
    paddingVertical: 13,
  },
  spine: { position: 'absolute', top: 0, bottom: 0, start: 0, width: 7, opacity: 0.3 },
  coverTitle: { fontSize: 15, lineHeight: 19 },
  coverAuthor: { fontSize: 11, lineHeight: 14 },
});

export { BookProgress, type BookProgressProps };
