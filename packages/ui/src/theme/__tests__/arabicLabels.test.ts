import { arabicLabels } from '../arabicLabels';
import { englishLabels } from '../englishLabels';

const LATIN: RegExp = /\p{Script=Latin}/u;

/** A value that fits most labels. The ones that take something else are listed below. */
const SAMPLE: number = 12;

const SPECIAL: Readonly<Record<string, string>> = {
  bodyPart: arabicLabels.bodyPart('upper-arm', 'back', 'left'),
  joined: arabicLabels.joined(['سلمى', 'كريم']),
  listOf: arabicLabels.listOf(['سلمى', 'كريم', 'هدى']),
  repeats: arabicLabels.repeats(3, 'week', 'الاثنين'),
};

const textsIn = (name: string, value: unknown): readonly string[] => {
  if (typeof value === 'string') return [value];
  if (name in SPECIAL) return [SPECIAL[name] ?? ''];
  if (typeof value === 'function') {
    return [String(Reflect.apply(value, undefined, [SAMPLE, SAMPLE, SAMPLE]))];
  }
  const parts: readonly unknown[] =
    typeof value === 'object' && value !== null ? Object.values(value) : [];
  return parts.flatMap((part) => textsIn('', part));
};

describe('arabicLabels', () => {
  it.each(Object.keys(englishLabels))('has %s in Arabic', (name) => {
    const texts = textsIn(name, Reflect.get(arabicLabels, name));

    expect(texts).not.toHaveLength(0);
    for (const text of texts) expect(text).not.toMatch(LATIN);
  });

  it('counts the way Arabic does', () => {
    expect(arabicLabels.newMessages(1)).toBe('رسالة جديدة');
    expect(arabicLabels.newMessages(2)).toBe('رسالتان جديدتان');
    expect(arabicLabels.minutesLate(2)).toBe('متأخر دقيقتين');
    expect(arabicLabels.repeats(1, 'day', '')).toBe('كل يوم');
    expect(arabicLabels.repeats(2, 'week', '')).toBe('كل أسبوعين');
    expect(arabicLabels.tablets('½', 0.5)).toBe('½ قرص');
    expect(arabicLabels.durationOf(3, 0)).toBe('3 ساعات');
    expect(arabicLabels.durationOf(7, 20)).toBe('7 س 20 د');
  });

  it('gives the sides of the body the gender of the part', () => {
    expect(arabicLabels.bodyPart('hand', 'front', 'right')).toBe('اليد اليمنى');
    expect(arabicLabels.bodyPart('forearm', 'back', 'left')).toBe('الساعد الأيسر من الخلف');
    expect(arabicLabels.bodyPart('head', 'front', undefined)).toBe('الرأس');
  });

  it('keeps names and amounts apart from the sentence', () => {
    expect(arabicLabels.paidPerson('Anna 2', '€12')).toBe(
      'دُفع \u2068€12\u2069 إلى \u2068Anna 2\u2069',
    );
  });

  it('ties the comma to the text before it, or Apple swaps a day and its hours', () => {
    expect(arabicLabels.joined(['الجمعة', '٩'])).toMatch(/\u2069\u200f، [\u2067\u2068]/);
  });
});
