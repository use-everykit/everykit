import { memo, type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  BUTTON_GAP,
  Choice,
  radioKeys,
  Text,
  usePlaceStyle,
  useRoom,
  useStableHandler,
  type Option,
} from '../base';
import { useLabels, useTheme, type ColorName } from '../theme';
import { MatrixRow } from './MatrixRow';

interface VariantRow<Row extends string> extends Option<Row> {
  /** A hex color like #4a1942, shown next to its name. */
  readonly color?: string;
}

interface Variant<Row extends string, Column extends string> {
  readonly row: Row;
  readonly column: Column;
}

interface VariantGridProps<Row extends string, Column extends string> {
  readonly label: string;
  readonly rows: readonly VariantRow<Row>[];
  readonly columns: readonly Option<Column>[];
  /** How many are left. Zero cannot be chosen. */
  readonly stock: (row: Row, column: Column) => number;
  readonly value: Variant<Row, Column> | undefined;
  readonly onChange: (value: Variant<Row, Column>) => void;
}

interface CellProps {
  readonly label: string;
  readonly count: number;
  readonly checked: boolean;
  /** Whether it shares its row or column with the chosen one. */
  readonly isBeside: boolean;
  readonly isTabStop: boolean;
  /** The index of its row and of its column. */
  readonly row: number;
  readonly column: number;
  readonly onPick: (row: number, column: number) => void;
}

const ROOM_FOR_HEADINGS: number = 290;

const cellColors = (
  count: number,
  checked: boolean,
  isBeside: boolean,
): readonly [ColorName, ColorName] => {
  if (count === 0) return ['canvas', 'muted'];
  if (checked) return ['primary', 'onPrimary'];
  return isBeside ? ['tint', 'onTint'] : ['surface', 'ink'];
};

const Cell: FC<CellProps> = ({
  label,
  count,
  checked,
  isBeside,
  isTabStop,
  row,
  column,
  onPick,
}) => {
  const { colors, corners } = useTheme();
  const place = usePlaceStyle(corners.outer * 0.82);
  const [background, foreground] = cellColors(count, checked, isBeside);

  return (
    <Choice
      role="radio"
      label={label}
      checked={checked}
      disabled={count === 0}
      fades={false}
      isTabStop={isTabStop}
      onPress={() => onPick(row, column)}
      style={[
        styles.cell,
        place,
        {
          backgroundColor: colors[background],
          borderColor: count === 0 ? colors.line : colors[background],
        },
      ]}
    >
      <Text weight={checked ? 'semibold' : 'regular'} color={foreground}>
        {count}
      </Text>
    </Choice>
  );
};

const MemoCell = memo(Cell);

/** Shows how many are left of each color and size, and lets people choose one. */
const VariantGrid = <Row extends string, Column extends string>({
  label,
  rows,
  columns,
  stock,
  value,
  onChange,
}: VariantGridProps<Row, Column>): ReactElement => {
  const { colors } = useTheme();
  const labels = useLabels();
  const { room, onLayout } = useRoom();
  const isStacked = room < ROOM_FOR_HEADINGS;
  const all = rows.flatMap((row) =>
    columns.map((column) => ({ row: row.value, column: column.value })),
  );
  const inStock = all.filter((variant) => stock(variant.row, variant.column) > 0);
  const stop =
    inStock.find(({ row, column }) => row === value?.row && column === value.column) ?? inStock[0];

  const pick = useStableHandler((rowIndex: number, columnIndex: number): void => {
    const row = rows[rowIndex];
    const column = columns[columnIndex];
    if (row !== undefined && column !== undefined) {
      onChange({ row: row.value, column: column.value });
    }
  });

  return (
    <View
      {...radioKeys}
      role="radiogroup"
      aria-label={label}
      onLayout={onLayout}
      style={styles.grid}
    >
      <MatrixRow heading={null} isStacked={isStacked}>
        {columns.map((column) => (
          <Text key={column.value} variant="label" style={styles.column}>
            {column.label}
          </Text>
        ))}
      </MatrixRow>
      {rows.map((row, rowIndex) => (
        <MatrixRow
          key={row.value}
          isStacked={isStacked}
          heading={
            <View style={styles.row}>
              {row.color !== undefined && (
                <View
                  style={[styles.color, { backgroundColor: row.color, borderColor: colors.line }]}
                />
              )}
              <Text style={styles.name}>{row.label}</Text>
            </View>
          }
        >
          {columns.map((column, columnIndex) => {
            const count = stock(row.value, column.value);
            const isRow = row.value === value?.row;
            const isColumn = column.value === value?.column;
            return (
              <MemoCell
                key={column.value}
                label={`${row.label}, ${column.label}, ${labels.stockLeft(count)}`}
                count={count}
                checked={isRow && isColumn}
                isBeside={isRow || isColumn}
                isTabStop={stop?.row === row.value && stop.column === column.value}
                row={rowIndex}
                column={columnIndex}
                onPick={pick}
              />
            );
          })}
        </MatrixRow>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: { gap: BUTTON_GAP },
  column: { flex: 1, paddingBottom: 4, textAlign: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  color: { width: 18, height: 18, borderRadius: 6, borderWidth: 1 },
  name: { flexShrink: 1 },
  cell: { minHeight: 48, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
});

export { VariantGrid, type Variant, type VariantGridProps, type VariantRow };
