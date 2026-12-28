import { plumTart } from './plumTart';
import { translated } from './translated';

const clock = (minutes: number, seconds: number): string =>
  `${minutes}:${String(seconds).padStart(2, '0')}`;

const healthText = translated({
  en: {
    workout: { section: 'Workout sets', title: 'Squat', unit: 'kg' },
    medicine: {
      title: 'Medicine for today',
      morning: 'Morning',
      evening: 'Evening',
      levothyroxine: { name: 'Levothyroxine', detail: '1 tablet, empty stomach' },
      vitamin: { name: 'Vitamin D', detail: '2 drops with food' },
      cetirizine: { name: 'Cetirizine', detail: '1 tablet' },
      runningOut: 'Six tablets of levothyroxine left. Order this week.',
    },
    dose: { title: 'Medicine dose', morning: 'Morning', midday: 'Midday', night: 'Night' },
    sleep: 'Sleep',
    ferritin: {
      title: 'Lab result',
      name: 'Ferritin',
      unit: 'µg/L',
      note: 'Ferritin shows how much iron your body has stored. Dr Achterberg has seen this and will call before Friday.',
    },
    potassium: { title: 'Lab result in range', name: 'Potassium', unit: 'mmol/L' },
    pain: 'Where it hurts',
    size: 'Weight and height',
    granola: {
      section: 'Nutrition label',
      title: 'Oat granola',
      bowl: 'One bowl, 45 g',
      hundred: '100 g',
      kcal: 'kcal',
      grams: 'g',
      energy: 'Energy',
      fat: 'Fat',
      saturated: 'of which saturated',
      carbohydrate: 'Carbohydrate',
      sugars: 'of which sugars',
      fibre: 'Fibre',
      protein: 'Protein',
      salt: 'Salt',
    },
    tart: {
      title: 'Recipe with timers',
      ...plumTart.en,
      clock,
      timeIsUp: 'Time is up',
    },
  },
  ar: {
    workout: { section: 'مجموعات التمرين', title: 'سكوات', unit: 'كغ' },
    medicine: {
      title: 'أدوية اليوم',
      morning: 'الصباح',
      evening: 'المساء',
      levothyroxine: { name: 'ليفوثيروكسين', detail: 'قرص واحد على الريق' },
      vitamin: { name: 'فيتامين د', detail: 'قطرتان مع الطعام' },
      cetirizine: { name: 'سيتريزين', detail: 'قرص واحد' },
      runningOut: 'بقيت ستة أقراص من الليفوثيروكسين. اطلب علبة جديدة هذا الأسبوع.',
    },
    dose: { title: 'جرعة الدواء', morning: 'صباحًا', midday: 'ظهرًا', night: 'ليلًا' },
    sleep: 'النوم',
    ferritin: {
      title: 'نتيجة تحليل',
      name: 'الفيريتين',
      unit: 'مكغ/ل',
      note: 'يبيّن الفيريتين كمية الحديد المخزّنة في جسمك. اطّلعت د. أسماء على النتيجة وستتصل بك قبل الجمعة.',
    },
    potassium: { title: 'نتيجة طبيعية', name: 'البوتاسيوم', unit: 'ملمول/ل' },
    pain: 'مكان الألم',
    size: 'الوزن والطول',
    granola: {
      section: 'القيمة الغذائية',
      title: 'غرانولا الشوفان',
      bowl: 'زبدية، 45 غ',
      hundred: '100 غ',
      kcal: 'سعرة',
      grams: 'غ',
      energy: 'الطاقة',
      fat: 'الدهون',
      saturated: 'منها مشبعة',
      carbohydrate: 'الكربوهيدرات',
      sugars: 'منها سكريات',
      fibre: 'الألياف',
      protein: 'البروتين',
      salt: 'الملح',
    },
    tart: {
      title: 'وصفة بمؤقتات',
      ...plumTart.ar,
      clock,
      timeIsUp: 'انتهى الوقت',
    },
  },
});

export { healthText };
