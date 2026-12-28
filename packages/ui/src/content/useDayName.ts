import { formatDay } from '../base';
import { useLabels, useLocale } from '../theme';

const dayBefore = (day: string): string => {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() - 1);
  return date.toISOString().slice(0, 10);
};

/** Names a day the way people do, as today, yesterday or Thursday 7 January. */
const useDayName = (today: string | undefined): ((day: string) => string) => {
  const labels = useLabels();
  const locale = useLocale();

  return (day) => {
    if (day === today) return labels.today;
    if (today !== undefined && day === dayBefore(today)) return labels.yesterday;
    return formatDay(day, locale, { weekday: 'long', day: 'numeric', month: 'long' });
  };
};

export { dayBefore, useDayName };
