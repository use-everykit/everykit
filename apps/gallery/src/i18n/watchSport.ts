import { translated } from './translated';

const watchSportText = translated({
  en: { title: 'Sport and health' },
  ar: { title: 'الرياضة والصحة' },
});

const watchRunText = translated({
  en: {
    title: 'Run',
    start: 'Start the run',
    last: (km: string): string => `Last time ${km} km`,
    pace: 'km, 5:38 each',
    end: 'End the run?',
    endAction: 'End it',
  },
  ar: {
    title: 'الجري',
    start: 'بدء الجري',
    last: (km) => `آخر مرة ${km} كم`,
    pace: 'كم، بمعدل 5:38',
    end: 'إنهاء الجري؟',
    endAction: 'إنهاء',
  },
});

const watchGoalsText = translated({
  en: {
    title: 'Goals',
    walk: { label: 'Walking', text: '6.2 of 8 km' },
    stairs: { label: 'Stairs', text: '9 of 12 floors' },
    stand: { label: 'On your feet', text: '7 of 10 hours' },
  },
  ar: {
    title: 'الأهداف',
    walk: { label: 'المشي', text: '6.2 من 8 كم' },
    stairs: { label: 'الدرج', text: '9 من 12 طابقًا' },
    stand: { label: 'الوقوف', text: '7 من 10 ساعات' },
  },
});

const watchHeartText = translated({
  en: { title: 'Heart rate', since: 'Since this morning' },
  ar: { title: 'معدل النبض', since: 'منذ الصباح' },
});

const watchNightText = translated({
  en: { title: 'Last night' },
  ar: { title: 'الليلة الماضية' },
});

const watchMedicineText = translated({
  en: {
    title: 'Medicine',
    name: 'Half a white one',
    detail: 'After lunch',
    taken: 'Well done',
    next: 'Next one at 21:00',
    later: 'Reminder in 10\u00a0min',
  },
  ar: {
    title: 'الدواء',
    name: 'نصف حبة بيضاء',
    detail: 'بعد الغداء',
    taken: 'بالشفاء',
    next: 'الجرعة التالية 9:00 م',
    later: 'تذكير بعد 10 دقائق',
  },
});

const watchBreathingText = translated({
  en: { title: 'Breathing' },
  ar: { title: 'التنفس' },
});

export {
  watchBreathingText,
  watchGoalsText,
  watchHeartText,
  watchMedicineText,
  watchNightText,
  watchRunText,
  watchSportText,
};
