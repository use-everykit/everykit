import { translated } from './translated';

const watchPartsText = translated({
  en: { title: 'Parts' },
  ar: { title: 'المكوّنات' },
});

const watchRowsText = translated({
  en: {
    title: 'Rows',
    today: 'Today',
    parcel: 'Parcel',
    parcelDetail: 'At the corner shop',
    parcelOpened: 'Open until 21:00',
    bus: 'Bus 12',
    busDetail: 'Station Road',
    busIn: '4 min',
    steps: 'Steps',
    stepCount: '6,204',
    boiler: 'Boiler',
    boilerDetail: 'Not connected',
  },
  ar: {
    title: 'الصفوف',
    today: 'اليوم',
    parcel: 'الطرد',
    parcelDetail: 'في دكان الحي',
    parcelOpened: 'مفتوح حتى 9:00 م',
    bus: 'الحافلة 12',
    busDetail: 'شارع المحطة',
    busIn: '4 د',
    steps: 'الخطوات',
    stepCount: '6204',
    boiler: 'السخّان',
    boilerDetail: 'غير متصل',
  },
});

const watchButtonsText = translated({
  en: {
    title: 'Buttons',
    kettle: 'Boil water',
    kettleOn: 'Switch off',
    lights: 'Lights off',
    lightsOn: 'Lights on',
    open: 'Open the gate',
    opening: 'Opening',
    alarm: 'Stop the alarm',
    alarmStopped: 'Alarm stopped',
    quieter: 'Quieter',
    louder: 'Louder',
    volume: (level: number) => `Volume ${level}`,
  },
  ar: {
    title: 'الأزرار',
    kettle: 'غلي الماء',
    kettleOn: 'إيقاف الغلاية',
    lights: 'إطفاء الأنوار',
    lightsOn: 'إضاءة الأنوار',
    open: 'فتح البوابة',
    opening: 'جارٍ الفتح',
    alarm: 'إيقاف الإنذار',
    alarmStopped: 'توقّف الإنذار',
    quieter: 'خفض الصوت',
    louder: 'رفع الصوت',
    volume: (level: number) => `الصوت ${level}`,
  },
});

const watchChoiceText = translated({
  en: {
    title: 'Pick one',
    label: 'Egg',
    soft: 'Soft, 5\u00a0min',
    medium: 'Medium, 7\u00a0min',
    hard: 'Hard, 10\u00a0min',
  },
  ar: {
    title: 'اختيار واحد',
    label: 'سلق البيض',
    soft: 'طري، 5\u00a0د',
    medium: 'متوسط، 7\u00a0د',
    hard: 'قاسٍ، 10\u00a0د',
  },
});

const watchSeveralText = translated({
  en: {
    title: 'Pick some',
    label: 'Who gets a message when I am late',
    home: 'Everyone at home',
    school: 'The school',
    neighbour: 'Mrs Lindqvist next door',
    work: 'Work',
  },
  ar: {
    title: 'اختيار متعدّد',
    label: 'من تصله رسالة عندما أتأخر',
    home: 'العائلة',
    school: 'المدرسة',
    neighbour: 'جارتنا أم سامر',
    work: 'العمل',
  },
});

const watchTogglesText = translated({
  en: {
    title: 'Switches',
    silent: 'Silent',
    silentDetail: 'Until 07:00',
    wrist: 'Raise to wake',
    location: 'Location',
    phone: 'Ring my phone',
    phoneDetail: 'Out of reach',
  },
  ar: {
    title: 'المفاتيح',
    silent: 'صامت',
    silentDetail: 'حتى 7:00 ص',
    wrist: 'التشغيل برفع المعصم',
    location: 'الموقع',
    phone: 'رنين هاتفي',
    phoneDetail: 'خارج النطاق',
  },
});

const watchQuestionsText = translated({
  en: {
    title: 'Questions',
    delete: 'Delete memo',
    deleteTitle: 'Delete the memo?',
    deleteDetail: '42 seconds, from Tuesday',
    deleteAction: 'Delete',
    call: 'Call Ines',
    callTitle: 'Call Ines now? It is 03:20 in Lima',
  },
  ar: {
    title: 'الأسئلة',
    delete: 'حذف التسجيل',
    deleteTitle: 'هل تريد حذف التسجيل؟',
    deleteDetail: '42 ثانية، من يوم الثلاثاء',
    deleteAction: 'حذف',
    call: 'الاتصال بليلى',
    callTitle: 'هل تتصل بليلى الآن؟ الساعة عندها 3:20 ص',
  },
});

const watchMessagesText = translated({
  en: {
    title: 'Messages',
    pay: 'Pay for coffee',
    paid: 'Paid',
    paidDetail: '€3.40 at Bar Nove',
    send: 'Send my location',
    sent: 'Ines can see you',
    ticket: 'Get my ticket',
    ticketFailed: 'No ticket yet',
    ticketDetail: 'The phone is too far away',
    unlock: 'Unlock the bike',
    unlockFailed: 'The bike is in use',
  },
  ar: {
    title: 'الرسائل',
    pay: 'دفع ثمن القهوة',
    paid: 'تم الدفع',
    paidDetail: '14 ر.س. في مقهى الياسمين',
    send: 'إرسال موقعي',
    sent: 'ليلى ترى موقعك الآن',
    ticket: 'تنزيل تذكرتي',
    ticketFailed: 'تعذّر تنزيل التذكرة',
    ticketDetail: 'الهاتف بعيد جدًا',
    unlock: 'فتح قفل الدراجة',
    unlockFailed: 'الدراجة قيد الاستخدام',
  },
});

export {
  watchButtonsText,
  watchChoiceText,
  watchMessagesText,
  watchPartsText,
  watchQuestionsText,
  watchRowsText,
  watchSeveralText,
  watchTogglesText,
};
