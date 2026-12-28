import { memo, type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, Pressable, RING_ROOM, sameList, Text, usePlaceStyle } from '../base';
import { Icon } from '../icons';
import { useLabels, useLocale, useTheme } from '../theme';
import {
  cellText,
  isAtEnd,
  nextSort,
  sortRows,
  type TableColumn,
  type TableSort,
} from './tableRows';

interface TableProps<Row> {
  readonly label: string;
  readonly columns: readonly TableColumn<Row>[];
  readonly rows: readonly Row[];
  readonly sort?: TableSort;
  /** Turns the titles into buttons that sort the rows. */
  readonly onSortChange?: (sort: TableSort) => void;
}

interface HeaderProps {
  readonly title: string;
  readonly direction: TableSort['direction'] | undefined;
  readonly atEnd: boolean;
  readonly onPress: () => void;
}

interface LineProps {
  readonly label: string;
  readonly texts: readonly string[];
  /** The widths of the columns, compared to each other. */
  readonly shares: readonly number[];
  /** Which columns stand at the end of their width. */
  readonly ends: readonly boolean[];
}

const SortHeader: FC<HeaderProps> = ({ title, direction, atEnd, onPress }) => {
  const labels = useLabels();
  const order = direction === 'up' ? labels.sortedUp : labels.sortedDown;

  return (
    <Pressable
      role="button"
      aria-label={direction === undefined ? title : `${title}, ${order}`}
      onPress={onPress}
      style={({ pressed }) => [styles.sort, atEnd && styles.sortAtEnd, pressed && styles.pressed]}
    >
      <Text
        variant="small"
        weight="semibold"
        style={[styles.sortTitle, direction !== undefined && styles.sorted]}
      >
        {title}
      </Text>
      {direction !== undefined && <Icon name={direction} size={19} />}
    </Pressable>
  );
};

const Line: FC<LineProps> = ({ label, texts, shares, ends }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <View
      accessible
      role="row"
      aria-label={label}
      style={[styles.row, place, { backgroundColor: colors.surface }]}
    >
      {texts.map((text, index) => (
        <View key={index} role="cell" style={[styles.cell, { flex: shares[index] }]}>
          <Text style={[styles.text, ends[index] === true && styles.atEnd]}>{text}</Text>
        </View>
      ))}
    </View>
  );
};

/** The arrays are rebuilt on every render, so their contents are compared. */
const MemoLine = memo(
  Line,
  (one, other) =>
    one.label === other.label &&
    sameList(one.texts, other.texts) &&
    sameList(one.shares, other.shares) &&
    sameList(one.ends, other.ends),
);

const Table = <Row,>({
  label,
  columns,
  rows,
  sort,
  onSortChange,
}: TableProps<Row>): ReactElement => {
  const locale = useLocale();
  const shares = columns.map(({ share = 1 }) => share);
  const ends = columns.map((column) => isAtEnd(column, rows[0]));
  const textsOf = (row: Row): readonly string[] =>
    columns.map((column) => cellText(column, row, locale));

  return (
    <View role="table" aria-label={label}>
      <View role="row" style={styles.row}>
        {columns.map(({ key, title }, index) => (
          <View key={key} role="columnheader" style={[styles.headerCell, { flex: shares[index] }]}>
            {onSortChange === undefined ? (
              <Text variant="small" weight="semibold" style={ends[index] === true && styles.atEnd}>
                {title}
              </Text>
            ) : (
              <SortHeader
                title={title}
                direction={sort?.key === key ? sort.direction : undefined}
                atEnd={ends[index] === true}
                onPress={() => onSortChange(nextSort(sort, key))}
              />
            )}
          </View>
        ))}
      </View>
      <Group>
        {sortRows(rows, columns, sort, locale).map(({ row, index }) => {
          const texts = textsOf(row);
          return (
            <MemoLine
              key={index}
              label={columns.map(({ title }, at) => `${title}: ${texts[at] ?? ''}`).join(', ')}
              texts={texts}
              shares={shares}
              ends={ends}
            />
          );
        })}
      </Group>
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', paddingHorizontal: 13 },
  headerCell: { justifyContent: 'center', paddingVertical: 6 },
  cell: { justifyContent: 'center', paddingVertical: 13 },
  text: { fontSize: 16, lineHeight: 23 },
  atEnd: { alignSelf: 'flex-end' },
  sort: { ...RING_ROOM, minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 6 },
  sortAtEnd: { justifyContent: 'flex-end' },
  sortTitle: { flexShrink: 1 },
  sorted: { textDecorationLine: 'underline' },
  pressed: { opacity: 0.75 },
});

export { Table, type TableProps };
