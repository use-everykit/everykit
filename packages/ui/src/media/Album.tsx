import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, Text, useNumber, usePlaceStyle } from '../base';
import { Tappable, type Photo } from '../content';
import { useLabels, useTheme } from '../theme';

interface AlbumProps {
  readonly title: string;
  /** The first five show, and the first one is the largest. */
  readonly photos: readonly Photo[];
  /** The number of photos in the album, when there are more than the ones given here. */
  readonly count?: number;
  readonly onPressPhoto: (id: string) => void;
}

interface CellProps {
  readonly photo: Photo;
  readonly isLarge?: boolean;
  /** How many more there are after this one. */
  readonly hidden?: number;
  readonly onPress: () => void;
}

const SHOWN: number = 5;

const Cell: FC<CellProps> = ({ photo, isLarge = false, hidden = 0, onPress }) => {
  const number = useNumber();
  const { colors, scheme } = useTheme();
  // Dark in both schemes, like the photo below it.
  const shade = scheme === 'dark' ? 'canvas' : 'ink';
  const labels = useLabels();
  const place = usePlaceStyle();

  return (
    <Tappable
      label={hidden > 0 ? `${photo.label}, ${labels.moreCount(hidden)}` : photo.label}
      onPress={onPress}
      style={[styles.cell, isLarge && styles.large, place, { backgroundColor: colors.tint }]}
    >
      {photo.picture}
      {hidden > 0 && (
        <View style={styles.cover}>
          <View style={[styles.cover, styles.shade, { backgroundColor: colors[shade] }]} />
          <Text variant="title" color={shade === 'ink' ? 'canvas' : 'ink'} role="presentation">
            {`+${number(hidden)}`}
          </Text>
        </View>
      )}
    </Tappable>
  );
};

const Album: FC<AlbumProps> = ({ title, photos, count, onPressPhoto }) => {
  const labels = useLabels();
  const total = count ?? photos.length;
  const top = photos.slice(0, 2);
  const bottom = photos.slice(2, SHOWN);

  return (
    <View style={styles.album}>
      <Group>
        <Group direction="row" style={styles.top}>
          {top.map((photo, index) => (
            <Cell
              key={photo.id}
              photo={photo}
              isLarge={index === 0}
              onPress={() => onPressPhoto(photo.id)}
            />
          ))}
        </Group>
        {bottom.length > 0 && (
          <Group direction="row" style={styles.bottom}>
            {bottom.map((photo, index) => (
              <Cell
                key={photo.id}
                photo={photo}
                hidden={index === bottom.length - 1 ? total - top.length - bottom.length : 0}
                onPress={() => onPressPhoto(photo.id)}
              />
            ))}
          </Group>
        )}
      </Group>
      <View style={styles.caption}>
        <Text weight="semibold" style={styles.title}>
          {title}
        </Text>
        <Text variant="small" color="muted">
          {labels.photoCount(total)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  album: { gap: 12 },
  top: { height: 210 },
  bottom: { height: 104 },
  cell: { flex: 1, overflow: 'hidden' },
  large: { flex: 2 },
  cover: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  shade: { opacity: 0.7 },
  caption: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: 12 },
  title: { flexGrow: 1, flexShrink: 1 },
});

export { Album, type AlbumProps };
