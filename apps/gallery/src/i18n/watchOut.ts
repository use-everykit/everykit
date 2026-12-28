import { translated } from './translated';

const watchOutText = translated({
  en: { title: 'On the way' },
  ar: { title: 'في الطريق' },
});

const watchDirectionsText = translated({
  en: {
    title: 'Directions',
    turns: [
      { distance: '400 m', text: 'Right into Mill Road' },
      { distance: '80 m', text: 'Left after the bridge' },
      { distance: '1.2 km', text: 'Straight on along the canal' },
    ],
  },
  ar: {
    title: 'الاتجاهات',
    turns: [
      { distance: '400 م', text: 'يمينًا إلى شارع الطاحونة' },
      { distance: '80 م', text: 'يسارًا بعد الجسر' },
      { distance: '1.2 كم', text: 'إلى الأمام بمحاذاة النهر' },
    ],
  },
});

const watchTrainsText = translated({
  en: {
    title: 'Departures',
    station: 'Mill Road',
    harbour: { to: 'Harbour', track: '2' },
    university: { to: 'University', track: '1' },
    airport: { to: 'Airport', track: '4' },
    stops: 'Every stop',
  },
  ar: {
    title: 'مواعيد القطارات',
    station: 'محطة الحجاز',
    harbour: { to: 'الميناء', track: '2' },
    university: { to: 'الجامعة', track: '1' },
    airport: { to: 'المطار', track: '4' },
    stops: 'يقف في كل المحطات',
  },
});

const watchTicketText = translated({
  en: { title: 'Ticket', seat: 'Row F, seat\u00a012', detail: 'Doors at 19:30' },
  ar: { title: 'التذكرة', seat: 'الصف 6، المقعد\u00a012', detail: 'تُفتح الأبواب 7:30 م' },
});

const watchPaymentText = translated({
  en: {
    title: 'Pay',
    payee: 'Bar Nove',
    currency: 'EUR',
    method: 'Visa 4417',
    paid: 'Paid',
    paidDetail: 'The receipt is on your phone',
  },
  ar: {
    title: 'الدفع',
    payee: 'مقهى الياسمين',
    currency: 'SAR',
    method: 'مدى 4417',
    paid: 'تم الدفع',
    paidDetail: 'الإيصال على هاتفك',
  },
});

const watchWeatherText = translated({
  en: {
    title: 'Weather',
    place: 'Bergen',
    rain: 'Rain until three',
    easing: 'Easing off',
    dry: 'Dry and grey',
    wind: 'West wind',
    snow: 'Wet snow',
  },
  ar: {
    title: 'الطقس',
    place: 'بيروت',
    rain: 'مطر حتى الثالثة',
    easing: 'يخفّ المطر',
    dry: 'غائم دون مطر',
    wind: 'رياح غربية',
    snow: 'ثلج رطب',
  },
});

export {
  watchDirectionsText,
  watchOutText,
  watchPaymentText,
  watchTicketText,
  watchTrainsText,
  watchWeatherText,
};
