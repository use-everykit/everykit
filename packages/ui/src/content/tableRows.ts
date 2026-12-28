import { collator, numberFormatter } from '../base';

interface TableColumn<Row> {
  readonly key: string;
  readonly title: string;
  /** What the column sorts by, and shows unless there is a `text`. */
  readonly value: (row: Row) => string | number;
  readonly text?: (row: Row) => string;
  /** Numbers go to the end unless set. */
  readonly align?: 'start' | 'end';
  /** How wide it is compared to the other columns, 1 unless set. */
  readonly share?: number;
}

interface TableSort {
  readonly key: string;
  readonly direction: 'up' | 'down';
}

interface NumberedRow<Row> {
  readonly row: Row;
  /** Where it was before the sort. */
  readonly index: number;
}

const cellText = <Row>(column: TableColumn<Row>, row: Row, locale: string): string => {
  if (column.text !== undefined) return column.text(row);
  const value = column.value(row);
  return typeof value === 'number' ? numberFormatter(locale).format(value) : value;
};

const isAtEnd = <Row>(column: TableColumn<Row>, row: Row | undefined): boolean =>
  column.align === undefined
    ? row !== undefined && typeof column.value(row) === 'number'
    : column.align === 'end';

/** Equal rows stay in the order they came in. */
const sortRows = <Row>(
  rows: readonly Row[],
  columns: readonly TableColumn<Row>[],
  sort: TableSort | undefined,
  locale: string,
): readonly NumberedRow<Row>[] => {
  const numbered = rows.map((row, index) => ({ row, index }));
  const column = columns.find(({ key }) => key === sort?.key);
  if (sort === undefined || column === undefined) return numbered;
  const way = sort.direction === 'up' ? 1 : -1;
  return numbered.sort((one, other) => {
    const first = column.value(one.row);
    const second = column.value(other.row);
    return typeof first === 'number' && typeof second === 'number'
      ? (first - second) * way
      : collator(locale).compare(String(first), String(second)) * way;
  });
};

/** A press on the sorted column turns it around. Any other one starts from the low end. */
const nextSort = (sort: TableSort | undefined, key: string): TableSort => ({
  key,
  direction: sort?.key === key && sort.direction === 'up' ? 'down' : 'up',
});

export {
  cellText,
  isAtEnd,
  nextSort,
  sortRows,
  type NumberedRow,
  type TableColumn,
  type TableSort,
};
