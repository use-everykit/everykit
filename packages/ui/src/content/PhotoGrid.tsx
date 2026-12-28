import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, Text, useNumber, usePlaceStyle } from '../base';
import { useLabels, useTheme } from '../theme';
import { Tappable } from './Tappable';

interface Photo {
  readonly id: string;
  /** Read aloud in place of the picture. */
  readonly label: string;
  /** Fills the box it is in. */
  readonly picture: ReactNode;
}

interface PhotoGridProps {
  /** The first one is the largest. After three, the last one says how many are left. */
  readonly photos: readonly Photo[];
  readonly onPressPhoto: (id: string) => void;
}

interface TileProps {
  readonly photo: Photo;
  readonly hidden?: number;
  readonly onPress: () => void;
}

const HEIGHT: number = 210;
const SHOWN: number = 3;

const Tile: FC<TileProps> = ({ photo, hidden = 0, onPress }) => {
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
      style={[styles.tile, place, { backgroundColor: colors.tint }]}
    >
      {photo.picture}
      {hidden > 0 && (
        <View style={styles.cover}>
          <View style={[styles.cover, styles.shade, { backgroundColor: colors[shade] }]} />
          <Text variant="heading" color={shade === 'ink' ? 'canvas' : 'ink'} role="presentation">
            {`+${number(hidden)}`}
          </Text>
        </View>
      )}
    </Tappable>
  );
};

const PhotoGrid: FC<PhotoGridProps> = ({ photos, onPressPhoto }) => {
  const [first, ...others] = photos;
  if (first === undefined) return null;
  const beside = others.slice(0, SHOWN - 1);

  return (
    <Group direction="row" style={styles.grid}>
      <View style={styles.first}>
        <Tile photo={first} onPress={() => onPressPhoto(first.id)} />
      </View>
      {beside.length > 0 && (
        <Group style={styles.beside}>
          {beside.map((photo, index) => (
            <Tile
              key={photo.id}
              photo={photo}
              hidden={index === beside.length - 1 ? photos.length - SHOWN : 0}
              onPress={() => onPressPhoto(photo.id)}
            />
          ))}
        </Group>
      )}
    </Group>
  );
};

const styles = StyleSheet.create({
  grid: { height: HEIGHT },
  first: { flex: 2 },
  beside: { flex: 1 },
  tile: { flex: 1, overflow: 'hidden' },
  cover: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  shade: { opacity: 0.8 },
});

export { PhotoGrid, type Photo, type PhotoGridProps };
