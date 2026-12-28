import { isDay, makeDay } from './day';
import { type DatePart } from './format';

type DateDraft = Readonly<Record<DatePart, string>>;

const EMPTY_DRAFT: DateDraft = { day: '', month: '', year: '' };

const YEAR_DIGITS: number = 4;

const digitsOf = (part: DatePart): number => (part === 'year' ? YEAR_DIGITS : 2);

const toDraft = (day: string | undefined): DateDraft =>
  day === undefined
    ? EMPTY_DRAFT
    : { day: day.slice(8), month: day.slice(5, 7), year: day.slice(0, 4) };

/** Whether the digits could be a date, so that a mistake is worth pointing out. */
const isComplete = ({ day, month, year }: DateDraft): boolean =>
  day !== '' && month !== '' && year.length === YEAR_DIGITS;

const readDraft = (draft: DateDraft): string | undefined => {
  if (!isComplete(draft)) return undefined;
  const day = makeDay(Number(draft.year), Number(draft.month), Number(draft.day));
  return isDay(day) ? day : undefined;
};

export { digitsOf, EMPTY_DRAFT, isComplete, readDraft, toDraft, type DateDraft };
