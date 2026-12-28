import { arabicCount, type CountedNoun } from '../arabicCount';

const DAYS: CountedNoun = {
  one: 'يوم واحد',
  two: 'يومان',
  few: 'أيام',
  many: 'يومًا',
  other: 'يوم',
};

describe('arabicCount', () => {
  it.each([
    [0, '0 يوم'],
    [1, 'يوم واحد'],
    [2, 'يومان'],
    [3, '3 أيام'],
    [10, '10 أيام'],
    [11, '11 يومًا'],
    [99, '99 يومًا'],
    [100, '100 يوم'],
    [101, '101 يوم'],
    [102, '102 يوم'],
    [103, '103 أيام'],
    [111, '111 يومًا'],
    [1000, '1000 يوم'],
    [2.5, '2.5 يوم'],
  ])('counts %d', (count, text) => {
    expect(arabicCount(count, DAYS)).toBe(text);
  });

  it('takes a number that is written already', () => {
    expect(arabicCount(1250, DAYS, '1,250')).toBe('1,250 يومًا');
  });
});
