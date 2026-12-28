import { indexAfterKey } from '../useArrowKeys';

describe('indexAfterKey', () => {
  it('goes round at both ends', () => {
    expect(indexAfterKey('ArrowDown', 2, 3, 'column', false)).toBe(0);
    expect(indexAfterKey('ArrowUp', 0, 3, 'column', false)).toBe(2);
  });

  it('follows the reading direction in a row, but not in a column', () => {
    expect(indexAfterKey('ArrowLeft', 0, 3, 'row', true)).toBe(1);
    expect(indexAfterKey('ArrowLeft', 1, 3, 'row', false)).toBe(0);
    expect(indexAfterKey('ArrowDown', 0, 3, 'column', true)).toBe(1);
  });

  it('leaves other keys alone', () => {
    expect(indexAfterKey('ArrowRight', 0, 3, 'column', false)).toBeUndefined();
    expect(indexAfterKey('a', 0, 3, 'row', false)).toBeUndefined();
  });
});
