import { ALONE } from '../place';
import { placeInGrid } from '../TileGrid';

const corners = (index: number, count: number, columns: number): string => {
  const place = placeInGrid(ALONE, index, count, columns);
  return [
    place.topStart && 'topStart',
    place.topEnd && 'topEnd',
    place.bottomStart && 'bottomStart',
    place.bottomEnd && 'bottomEnd',
  ]
    .filter((corner) => corner !== false)
    .join(' ');
};

describe('placeInGrid', () => {
  it('rounds the four outer corners of a full grid', () => {
    const all = Array.from({ length: 6 }, (_, index) => corners(index, 6, 3));
    expect(all).toEqual(['topStart', '', 'topEnd', 'bottomStart', '', 'bottomEnd']);
  });

  it('rounds the step that a short last row leaves', () => {
    const all = Array.from({ length: 5 }, (_, index) => corners(index, 5, 3));
    expect(all).toEqual(['topStart', '', 'topEnd bottomEnd', 'bottomStart', 'bottomEnd']);
  });

  it('leaves the row above a stretched tile square', () => {
    expect(placeInGrid(ALONE, 5, 11, 6, true)).toMatchObject({ topEnd: true, bottomEnd: false });
    expect(placeInGrid(ALONE, 10, 11, 6, true)).toMatchObject({ topEnd: false, bottomEnd: true });
  });

  it('rounds both ends of a single row', () => {
    expect(corners(1, 2, 4)).toBe('topEnd bottomEnd');
  });
});
