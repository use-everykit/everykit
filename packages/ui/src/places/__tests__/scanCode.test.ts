import { drawCode } from '../scanCode';

describe('drawCode', () => {
  it('joins the dark squares of a row and leaves the light ones out', () => {
    const { path, columns, rows } = drawCode({
      matrix: [
        [true, true, false, true],
        [false, true, true, true],
      ],
    });
    expect(path).toBe('M0 0h2v1h-2zM3 0h1v1h-1zM1 1h3v1h-3z');
    expect([columns, rows]).toEqual([4, 2]);
  });

  it('draws every second width of a bar code', () => {
    expect(drawCode({ bars: [2, 1, 1, 3, 1] })).toEqual({
      path: 'M0 0h2v1h-2zM3 0h1v1h-1zM7 0h1v1h-1z',
      columns: 8,
      rows: 1,
    });
  });
});
