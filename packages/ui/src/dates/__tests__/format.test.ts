import { weekdaysFrom } from '../day';
import { columnName, datePartOrder, formatShortTime, formatTime } from '../format';

const namesOf = (locale: string): readonly string[] =>
  weekdaysFrom('sat').map((weekday) => columnName(weekday, locale));

describe('columnName', () => {
  it('keeps short names where all of them fit', () => {
    expect(namesOf('en')).toEqual(['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri']);
  });

  it('gives all seven days a letter as soon as one name is too long', () => {
    expect(namesOf('ar')).toEqual(['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج']);
  });
});

describe('datePartOrder', () => {
  it.each([
    ['en-GB', ['day', 'month', 'year']],
    ['ar', ['day', 'month', 'year']],
    ['ar-SY-u-nu-arab', ['day', 'month', 'year']],
    ['fa', ['year', 'month', 'day']],
  ])('orders the parts of a date for %s', (locale, order) => {
    expect(datePartOrder(locale)).toEqual(order);
  });
});

it('writes the half of the day in Arabic', () => {
  expect(formatTime('14:05', 'ar-SY-u-nu-arab')).toBe('٢:٠٥\u00a0م');
  expect(formatShortTime('09:00', 'ar-SY-u-nu-arab')).toBe('٩\u00a0ص');
});
