import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, usePlaceStyle } from '../base';
import { useLabels, useTheme } from '../theme';

interface PlaceholderProps {
  /** How many items are on their way, or enough to fill the screen. */
  readonly rows?: number;
  /** For items that start with a face or a picture. */
  readonly avatar?: boolean;
}

interface RowProps {
  readonly widths: readonly [number, number];
  readonly avatar: boolean;
}

/** In percent. They differ, as the lines of real text do. */
const WIDTHS: readonly (readonly [number, number])[] = [
  [62, 38],
  [48, 56],
  [70, 30],
];

const Row: FC<RowProps> = ({ widths, avatar }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();
  const tint = { backgroundColor: colors.tint };

  return (
    <View style={[styles.row, place, { backgroundColor: colors.surface }]}>
      {avatar && <View style={[styles.avatar, tint]} />}
      <View style={styles.lines}>
        {widths.map((width, line) => (
          <View key={line} style={[styles.line, tint, { width: `${width}%` }]} />
        ))}
      </View>
    </View>
  );
};

/** Stands in for a list while it loads. */
const Placeholder: FC<PlaceholderProps> = ({ rows = 3, avatar = false }) => {
  const labels = useLabels();

  return (
    <Group accessible role="img" aria-label={labels.loading}>
      {Array.from({ length: rows }, (_, row) => (
        <Row key={row} widths={WIDTHS[row % WIDTHS.length] ?? [50, 50]} avatar={avatar} />
      ))}
    </Group>
  );
};

const styles = StyleSheet.create({
  row: {
    minHeight: 66,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  avatar: { width: 44, height: 44, borderRadius: 22 },
  lines: { flex: 1, gap: 9 },
  line: { height: 14, borderRadius: 7 },
});

export { Placeholder, type PlaceholderProps };
