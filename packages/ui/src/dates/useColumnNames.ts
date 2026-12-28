import { useColumnText, type ColumnText } from '../base';
import { useLocale } from '../theme';
import { type Weekday } from './day';
import { columnName, weekdayName } from './format';

interface ColumnNames extends ColumnText {
  readonly names: readonly string[];
}

/** The days above narrow columns, down to their first letters on a watch. */
const useColumnNames = (
  weekdays: readonly Weekday[],
  fontSize: number,
  most: number,
): ColumnNames => {
  const locale = useLocale();
  const names = weekdays.map((weekday) => columnName(weekday, locale));
  const text = useColumnText(names, fontSize, most);
  return {
    ...text,
    names: text.isTight ? weekdays.map((day) => weekdayName(day, locale, 'narrow')) : names,
  };
};

export { useColumnNames };
