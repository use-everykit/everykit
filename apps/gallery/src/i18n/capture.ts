import { type SpokenText, type TextBlock } from '@everykit/ui';

import { arabicCount } from './arabicCount';
import { translated } from './translated';

interface Samples {
  readonly report: readonly TextBlock[];
  readonly shopping: readonly SpokenText[];
}

const captureSamples = translated<Samples>({
  en: {
    report: [
      {
        spans: [
          { text: 'We were ' },
          { text: 'two down', marks: ['bold'] },
          { text: ' at half time and it was raining sideways. Then Oluwaseun came on.' },
        ],
      },
      { kind: 'bullet', spans: [{ text: 'Goals: Oluwaseun, Mads, Oluwaseun' }] },
      { kind: 'bullet', spans: [{ text: 'Lost: one boot' }] },
    ],
    shopping: [
      { text: 'Two litres of milk, some' },
      { text: 'flowers', others: ['flour', 'floor'] },
      { text: 'and a' },
      { text: 'leek', others: ['leak'] },
      { text: 'for the soup.' },
    ],
  },
  ar: {
    report: [
      {
        spans: [
          { text: 'كنا ' },
          { text: 'متأخرين بهدفين', marks: ['bold'] },
          { text: ' عند الاستراحة والمطر ينهمر بغزارة. ثم دخل يوسف.' },
        ],
      },
      { kind: 'bullet', spans: [{ text: 'الأهداف: يوسف، مازن، يوسف' }] },
      { kind: 'bullet', spans: [{ text: 'المفقودات: فردة حذاء' }] },
    ],
    shopping: [
      { text: 'لتران من الحليب، وباقة' },
      { text: 'زهور', others: ['ظهور', 'زعتر'] },
      { text: 'وكيلو' },
      { text: 'تين', others: ['طين'] },
      { text: 'للمربّى.' },
    ],
  },
});

const captureText = translated({
  en: {
    report: { title: 'Styled text', label: 'Match report' },
    shopping: {
      title: 'Voice',
      label: 'Shopping list',
      placeholder: 'Say what is missing in the kitchen',
      hint: 'We were not sure of the underlined words. Press one to swap it.',
    },
    alarm: {
      title: 'Fill in a sentence',
      label: 'Alarm',
      wake: 'Wake me at',
      time: 'Time',
      on: 'on',
      days: 'Days',
      dayChoices: { work: 'weekdays', weekend: 'weekends', all: 'all seven days' },
      with: 'with',
      sound: 'Sound',
      sounds: { birds: 'birdsong', kettle: 'a kettle', radio: 'the radio' },
      end: ', and not a minute later.',
    },
    when: {
      title: 'Day and time',
      plumber: 'Call the plumber',
      tomorrow: 'Tomorrow at noon',
      friday: 'Friday morning',
      later: 'In 3 weeks',
      haircut: 'Next haircut',
    },
    scan: {
      title: 'Scan a code',
      hint: 'Hold the barcode between the corners',
      pickPhoto: 'Pick a photo of the code',
    },
    crop: {
      title: 'Crop a photo',
      shape: 'Shape',
      shapes: { square: 'Square', portrait: 'Portrait', wide: 'Wide' },
      photo: 'Photo of the boat. Drag it to choose what stays.',
      cut: (left: string, top: string) => `Cut ${left} from the left and ${top} from the top`,
    },
    color: { title: 'Mix a colour', sample: 'Saturday bread' },
    buy: {
      currency: 'EUR',
      title: 'Buy',
      loaf: 'Add rye loaf',
      loaves: (count: number) => `${count} in your basket`,
      tasting: 'Book the tasting',
      booked: 'See you on Friday',
      rolls: 'Milk rolls, sold out',
      rollsBack: 'Milk rolls are back tomorrow',
    },
  },
  ar: {
    report: { title: 'نص منسّق', label: 'تقرير المباراة' },
    shopping: {
      title: 'الصوت',
      label: 'قائمة التسوق',
      placeholder: 'قل ما ينقص في المطبخ',
      hint: 'لم نتأكد من الكلمات التي تحتها خط. المس كلمة لتغييرها.',
    },
    alarm: {
      title: 'أكمل الجملة',
      label: 'المنبّه',
      wake: 'أيقظني الساعة',
      time: 'الوقت',
      on: 'في',
      days: 'الأيام',
      dayChoices: { work: 'أيام العمل', weekend: 'العطلة الأسبوعية', all: 'كل أيام الأسبوع' },
      with: 'على صوت',
      sound: 'الصوت',
      sounds: { birds: 'العصافير', kettle: 'الإبريق', radio: 'الراديو' },
      end: '، ولا دقيقة بعدها.',
    },
    when: {
      title: 'اليوم والوقت',
      plumber: 'الاتصال بالسبّاك',
      tomorrow: 'غدًا ظهرًا',
      friday: 'صباح الجمعة',
      later: 'بعد 3 أسابيع',
      haircut: 'موعد الحلاقة القادم',
    },
    scan: {
      title: 'مسح رمز',
      hint: 'ضع الرمز الشريطي بين الزوايا',
      pickPhoto: 'اختر صورة للرمز',
    },
    crop: {
      title: 'قص صورة',
      shape: 'الشكل',
      shapes: { square: 'مربع', portrait: 'طولي', wide: 'عريض' },
      photo: 'صورة القارب. اسحبها لتختار ما يبقى منها.',
      cut: (left: string, top: string) => `قُصّ ${left} من اليسار و${top} من الأعلى`,
    },
    color: { title: 'مزج لون', sample: 'خبز يوم السبت' },
    buy: {
      currency: 'SAR',
      title: 'الشراء',
      loaf: 'إضافة رغيف شعير',
      loaves: (count: number) =>
        `في سلتك ${arabicCount(count, {
          none: 'لا شيء',
          one: 'رغيف واحد',
          two: 'رغيفان',
          few: 'أرغفة',
          many: 'رغيفًا',
          hundreds: 'رغيف',
        })}`,
      tasting: 'حجز جلسة التذوق',
      booked: 'نراك يوم الجمعة',
      rolls: 'خبز الحليب، نفدت الكمية',
      rollsBack: 'يعود خبز الحليب غدًا',
    },
  },
});

export { captureSamples, captureText };
