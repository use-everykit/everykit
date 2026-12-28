import { memo, useState, type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, sameList, SideScroll, Text, usePlaceStyle, useStableHandler } from '../base';
import { useFontScale, useLocale, useTheme } from '../theme';
import { cellText, type TableColumn } from './tableRows';

interface StickyTableProps<Row> {
  readonly label: string;
  /** The first one stays in view while the others scroll sideways. */
  readonly columns: readonly TableColumn<Row>[];
  readonly rows: readonly Row[];
  /** In points at the default text size. */
  readonly columnWidth?: number;
}

interface LineProps {
  readonly index: number;
  readonly minHeight: number | undefined;
  readonly onMeasure: (index: number, height: number) => void;
}

interface NameProps extends LineProps {
  readonly name: string;
}

interface CellsProps extends LineProps {
  readonly texts: readonly string[];
  /** Read aloud for the texts, with the names of the row and the column. */
  readonly labels: readonly string[];
  readonly width: number;
}

const NameLine: FC<NameProps> = ({ index, minHeight, onMeasure, name }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <View
      onLayout={({ nativeEvent }) => onMeasure(index, nativeEvent.layout.height)}
      style={[styles.line, place, { minHeight, backgroundColor: colors.tint }]}
    >
      <Text weight="semibold" color="onTint" style={styles.name}>
        {name}
      </Text>
    </View>
  );
};

const MemoNameLine = memo(NameLine);

const CellsLine: FC<CellsProps> = ({ index, minHeight, onMeasure, texts, labels, width }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <View
      onLayout={({ nativeEvent }) => onMeasure(index, nativeEvent.layout.height)}
      style={[styles.line, place, { minHeight, backgroundColor: colors.surface }]}
    >
      {texts.map((text, column) => (
        <Text
          key={column}
          aria-label={labels[column]}
          style={[styles.cell, styles.column, { minWidth: width }]}
        >
          {text}
        </Text>
      ))}
    </View>
  );
};

/** The arrays are rebuilt on every render, so their contents are compared. */
const MemoCellsLine = memo(
  CellsLine,
  (one, other) =>
    one.index === other.index &&
    one.minHeight === other.minHeight &&
    one.width === other.width &&
    sameList(one.texts, other.texts) &&
    sameList(one.labels, other.labels),
);

const StickyTable = <Row,>({
  label,
  columns,
  rows,
  columnWidth = 68,
}: StickyTableProps<Row>): ReactElement | null => {
  const locale = useLocale();
  const fontScale = useFontScale();
  /** Both sides of a row take the height of the taller one, as a long name can wrap. */
  const [heights, setHeights] = useState<Readonly<Record<number, number>>>({});
  const measure = useStableHandler((index: number, height: number): void =>
    setHeights((known) =>
      height > (known[index] ?? 0) + 0.5 ? { ...known, [index]: height } : known,
    ),
  );
  const [first, ...others] = columns;
  if (first === undefined) return null;
  const width = columnWidth * fontScale;

  return (
    <View role="group" aria-label={label}>
      <Group direction="row">
        <View style={styles.pinned}>
          <Text variant="small" weight="semibold" style={styles.header}>
            {first.title}
          </Text>
          <Group>
            {rows.map((row, index) => (
              <MemoNameLine
                key={index}
                index={index}
                minHeight={heights[index]}
                onMeasure={measure}
                name={cellText(first, row, locale)}
              />
            ))}
          </Group>
        </View>
        <SideScroll contentContainerStyle={styles.wide}>
          <View style={styles.others}>
            <View style={styles.line}>
              {others.map(({ key, title }) => (
                <Text
                  key={key}
                  aria-hidden
                  variant="small"
                  weight="semibold"
                  style={[styles.header, styles.column, { minWidth: width }]}
                >
                  {title}
                </Text>
              ))}
            </View>
            <Group>
              {rows.map((row, index) => {
                const name = cellText(first, row, locale);
                const texts = others.map((column) => cellText(column, row, locale));
                return (
                  <MemoCellsLine
                    key={index}
                    index={index}
                    minHeight={heights[index]}
                    onMeasure={measure}
                    texts={texts}
                    labels={others.map(({ title }, at) => `${name}, ${title}: ${texts[at] ?? ''}`)}
                    width={width}
                  />
                );
              })}
            </Group>
          </View>
        </SideScroll>
      </Group>
    </View>
  );
};

const styles = StyleSheet.create({
  pinned: { maxWidth: '45%' },
  wide: { flexGrow: 1 },
  others: { flexGrow: 1 },
  line: { flexDirection: 'row', alignItems: 'center' },
  header: { paddingHorizontal: 13, paddingVertical: 6 },
  // Columns of one width stay in line without measuring each cell.
  column: { flexGrow: 1, flexBasis: 0 },
  name: { flexShrink: 1, fontSize: 16, lineHeight: 23, padding: 13 },
  cell: { fontSize: 16, lineHeight: 23, paddingHorizontal: 13, paddingVertical: 13 },
});

export { StickyTable, type StickyTableProps };
