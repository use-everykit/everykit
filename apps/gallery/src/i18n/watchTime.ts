import { translated } from './translated';

const watchTimeText = translated({
  en: { title: 'Time' },
  ar: { title: 'الوقت' },
});

const watchTimerText = translated({
  en: {
    title: 'Timer',
    rice: 'Rice',
    eggs: 'Soft eggs',
    tea: 'Green tea',
    minutes: (count: number): string => `${count} min`,
  },
  ar: {
    title: 'المؤقّت',
    rice: 'الأرز',
    eggs: 'بيض مسلوق',
    tea: 'شاي بالنعناع',
    minutes: (count) => `${count} د`,
  },
});

const watchStopwatchText = translated({
  en: { title: 'Stopwatch' },
  ar: { title: 'ساعة الإيقاف' },
});

const watchAlarmText = translated({
  en: { title: 'Alarm', days: 'On weekdays', change: 'Set time' },
  ar: { title: 'المنبّه', days: 'في أيام العمل', change: 'ضبط الوقت' },
});

const watchHandsText = translated({
  en: {
    title: 'Face with hands',
    steps: { text: '6.2k', label: '6,204 steps' },
    rain: { text: '11h', label: 'Rain at 11' },
    next: 'Physio 09:00',
  },
  ar: {
    title: 'واجهة بعقارب',
    steps: { text: '6204', label: '6204 خطوات' },
    rain: { text: '11 ص', label: 'مطر الساعة 11 صباحًا' },
    next: 'الطبيب 9:00',
  },
});

const watchDigitsText = translated({
  en: {
    title: 'Face with digits',
    battery: { text: '68%', label: 'Battery 68%' },
    water: { text: '5', label: '5 glasses of water' },
    next: 'Bins out tonight',
  },
  ar: {
    title: 'واجهة رقمية',
    battery: { text: '68%', label: 'البطارية 68%' },
    water: { text: '5', label: '5 أكواب ماء' },
    next: 'موعد السبّاك غدًا',
  },
});

export {
  watchAlarmText,
  watchDigitsText,
  watchHandsText,
  watchStopwatchText,
  watchTimerText,
  watchTimeText,
};
