import { Children, isValidElement, useContext, type FC, type ReactNode } from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';

import { PART_GAP, PlaceContext, samePlace, type Place } from './place';

interface TileGridProps extends Omit<ViewProps, 'style'> {
  readonly columns: number;
  /** Stretches the last tile over the empty places after it. */
  readonly fillsLastRow?: boolean;
  /** Each child is one tile and takes its corners from `usePlaceStyle`. */
  readonly children: ReactNode;
}

const placeInGrid = (
  grid: Place,
  index: number,
  count: number,
  columns: number,
  fillsLastRow: boolean = false,
): Place => {
  const isFirstRow = index < columns;
  const isRowStart = index % columns === 0;
  const isRowEnd = index % columns === columns - 1 || index === count - 1;
  const isLastRow = Math.floor(index / columns) === Math.floor((count - 1) / columns);
  const hasNoneBelow = isLastRow || (!fillsLastRow && index + columns >= count);
  return samePlace({
    topStart: grid.topStart && index === 0,
    topEnd: grid.topEnd && isFirstRow && isRowEnd,
    bottomStart: grid.bottomStart && hasNoneBelow && isRowStart,
    bottomEnd: grid.bottomEnd && hasNoneBelow && isRowEnd,
    equal: true,
  });
};

const TileGrid: FC<TileGridProps> = ({ columns, fillsLastRow = false, children, ...viewProps }) => {
  const grid = useContext(PlaceContext);
  const tiles = Children.toArray(children);
  const rows = Array.from({ length: Math.ceil(tiles.length / columns) }, (_, row) =>
    tiles.slice(row * columns, (row + 1) * columns),
  );

  return (
    <View {...viewProps} style={styles.grid}>
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((tile, column) => {
            const index = rowIndex * columns + column;
            const isStretched = fillsLastRow && index === tiles.length - 1;
            return (
              <View
                key={isValidElement(tile) ? tile.key : index}
                style={[styles.place, isStretched && { flex: columns - column }]}
              >
                <PlaceContext value={placeInGrid(grid, index, tiles.length, columns, fillsLastRow)}>
                  {tile}
                </PlaceContext>
              </View>
            );
          })}
          {!fillsLastRow &&
            Array.from({ length: columns - row.length }, (_, blank) => (
              <View key={`blank${blank}`} style={styles.blank} />
            ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: { gap: PART_GAP },
  row: { flexDirection: 'row', gap: PART_GAP },
  // Lets the tile, which has a flex of its own, take the whole height.
  place: { flex: 1, flexDirection: 'row' },
  blank: { flex: 1 },
});

export { placeInGrid, TileGrid, type TileGridProps };
