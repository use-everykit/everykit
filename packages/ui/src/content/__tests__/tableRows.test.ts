import {
  cellText,
  isAtEnd,
  nextSort,
  sortRows,
  type NumberedRow,
  type TableColumn,
} from '../tableRows';

interface Trail {
  readonly name: string;
  readonly km: number;
}

const TRAILS: readonly Trail[] = [
  { name: 'Ravine loop', km: 7.4 },
  { name: 'Ånäs ridge', km: 18.2 },
  { name: 'Two lakes', km: 11.6 },
];

const NAME: TableColumn<Trail> = { key: 'name', title: 'Walk', value: ({ name }) => name };
const KM: TableColumn<Trail> = { key: 'km', title: 'km', value: ({ km }) => km };
const COLUMNS = [NAME, KM];

const names = (rows: readonly NumberedRow<Trail>[]): readonly string[] =>
  rows.map(({ row }) => row.name);

describe('sortRows', () => {
  it('compares numbers by size, not by their digits', () => {
    const up = sortRows(TRAILS, COLUMNS, { key: 'km', direction: 'up' }, 'en');
    expect(names(up)).toEqual(['Ravine loop', 'Two lakes', 'Ånäs ridge']);
    expect(up.map(({ index }) => index)).toEqual([0, 2, 1]);
  });

  it('sorts words by the alphabet of the reader', () => {
    const sort = { key: 'name', direction: 'up' } as const;
    expect(names(sortRows(TRAILS, COLUMNS, sort, 'en'))[0]).toBe('Ånäs ridge');
    expect(names(sortRows(TRAILS, COLUMNS, sort, 'sv')).at(-1)).toBe('Ånäs ridge');
  });

  it('leaves the rows alone without a sort', () => {
    const unsorted = sortRows(TRAILS, COLUMNS, undefined, 'en');
    expect(names(unsorted)).toEqual(TRAILS.map(({ name }) => name));
  });
});

describe('nextSort', () => {
  it('turns around on the same column and starts upwards on another', () => {
    expect(nextSort({ key: 'km', direction: 'up' }, 'km').direction).toBe('down');
    expect(nextSort({ key: 'km', direction: 'down' }, 'km').direction).toBe('up');
    expect(nextSort({ key: 'km', direction: 'down' }, 'name')).toEqual({
      key: 'name',
      direction: 'up',
    });
  });
});

describe('columns', () => {
  it('puts numbers at the end unless told otherwise', () => {
    expect(isAtEnd(KM, TRAILS[0])).toBe(true);
    expect(isAtEnd(NAME, TRAILS[0])).toBe(false);
    expect(isAtEnd({ ...KM, align: 'start' }, TRAILS[0])).toBe(false);
  });

  it('prefers its own text over the value', () => {
    const trail = { name: 'Two lakes', km: 1160.5 };
    expect(cellText(KM, trail, 'en')).toBe('1,160.5');
    expect(cellText({ ...KM, text: ({ km }) => `${km} km` }, trail, 'en')).toBe('1160.5 km');
  });
});
