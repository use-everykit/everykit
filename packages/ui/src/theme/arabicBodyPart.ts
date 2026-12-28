import { type BodyPlace, type Labels } from './labels';

interface PartName {
  readonly name: string;
  /** Only parts that come in twos have a left and a right. */
  readonly right?: string;
  readonly left?: string;
  readonly after?: string;
}

const MASCULINE = { right: 'الأيمن', left: 'الأيسر' } as const;
const FEMININE = { right: 'اليمنى', left: 'اليسرى' } as const;
const BEHIND = 'من الخلف';

const PARTS: Readonly<Record<BodyPlace, Readonly<Record<'front' | 'back', PartName>>>> = {
  head: { front: { name: 'الرأس' }, back: { name: 'مؤخرة الرأس' } },
  chest: { front: { name: 'الصدر' }, back: { name: 'أعلى الظهر' } },
  belly: { front: { name: 'البطن' }, back: { name: 'أسفل الظهر' } },
  hips: { front: { name: 'الوركان' }, back: { name: 'الأرداف' } },
  'upper-arm': {
    front: { name: 'العضد', ...MASCULINE },
    back: { name: 'العضد', ...MASCULINE, after: BEHIND },
  },
  forearm: {
    front: { name: 'الساعد', ...MASCULINE },
    back: { name: 'الساعد', ...MASCULINE, after: BEHIND },
  },
  hand: {
    front: { name: 'اليد', ...FEMININE },
    back: { name: 'اليد', ...FEMININE, after: BEHIND },
  },
  thigh: {
    front: { name: 'الفخذ', ...FEMININE },
    back: { name: 'الفخذ', ...FEMININE, after: BEHIND },
  },
  knee: {
    front: { name: 'الركبة', ...FEMININE },
    back: { name: 'الركبة', ...FEMININE, after: BEHIND },
  },
  shin: {
    front: { name: 'الساق', ...FEMININE },
    back: { name: 'ربلة الساق', ...FEMININE },
  },
  foot: {
    front: { name: 'القدم', ...FEMININE },
    back: { name: 'كعب القدم', ...FEMININE },
  },
};

const arabicBodyPart: Labels['bodyPart'] = (place, view, side) => {
  const part = PARTS[place][view];
  return [part.name, side && part[side], part.after].filter((word) => word !== undefined).join(' ');
};

export { arabicBodyPart };
