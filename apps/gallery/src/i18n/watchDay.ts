import { translated } from './translated';

const watchDayText = translated({
  en: { title: 'Every day' },
  ar: { title: 'كل يوم' },
});

const watchNoteText = translated({
  en: {
    title: 'Notification',
    question: 'Are you near the bakery?',
    from: 'Ines',
    reply: 'Reply',
    later: 'In 10 min',
    replies: ['Yes, what do you need?', 'On my way home', 'No, sorry', 'I will call you'],
    speaking: 'Listening',
    sent: 'Sent to Ines',
    snoozed: 'Again in 10 min',
  },
  ar: {
    title: 'إشعار',
    question: 'هل أنت قريب من المخبز؟',
    from: 'ليلى',
    reply: 'رد',
    later: 'بعد 10 دقائق',
    replies: ['نعم، ماذا تريدين؟', 'أنا في طريقي إلى البيت', 'لا، آسف', 'سأتصل بك'],
    speaking: 'أستمع إليك',
    sent: 'أُرسل إلى ليلى',
    snoozed: 'تذكير بعد 10 دقائق',
  },
});

const watchCallText = translated({
  en: { title: 'Call', name: 'Tomasz', detail: 'Mobile', again: 'Ring again' },
  ar: { title: 'مكالمة', name: 'أبو سامر', detail: 'الجوال', again: 'اتصال جديد' },
});

const watchMusicText = translated({
  en: {
    title: 'Music',
    songs: [
      { title: 'Low Tide', artist: 'The Harbour Lights' },
      { title: 'Second Kettle', artist: 'Nora Vane' },
      { title: 'Paper Boats', artist: 'Field & Daughter' },
    ],
  },
  ar: {
    title: 'الموسيقى',
    songs: [
      { title: 'ضفة النهر', artist: 'فرقة الميناء' },
      { title: 'قهوة الصباح', artist: 'سلمى حداد' },
      { title: 'مراكب من ورق', artist: 'ناي الشمال' },
    ],
  },
});

const watchCalendarText = translated({
  en: {
    title: 'Today',
    physio: 'Physio',
    lunch: 'Lunch with Omar',
    call: 'Call the roofer',
    choir: 'Choir',
  },
  ar: {
    title: 'اليوم',
    physio: 'العلاج الطبيعي',
    lunch: 'غداء مع عمر',
    call: 'الاتصال بالسبّاك',
    choir: 'درس العود',
  },
});

const watchTasksText = translated({
  en: {
    title: 'To do',
    plants: 'Water the tomatoes',
    parcel: { label: 'Post the parcel', detail: 'Before 17:00' },
    bins: 'Bins out',
    school: { label: 'Sign the school form', detail: 'In the blue folder' },
  },
  ar: {
    title: 'المهام',
    plants: 'سقي النعناع',
    parcel: { label: 'إرسال الطرد', detail: 'قبل 5:00 م' },
    bins: 'إخراج القمامة',
    school: { label: 'توقيع ورقة المدرسة', detail: 'في الملف الأزرق' },
  },
});

const watchShoppingText = translated({
  en: {
    title: 'Shop',
    lemons: { label: 'Lemons', detail: '4, unwaxed' },
    bread: { label: 'Flat bread' },
    milk: { label: 'Oat milk', detail: '2 cartons' },
    candles: { label: 'Candles' },
    added: 'Matches are on the list',
  },
  ar: {
    title: 'المشتريات',
    lemons: { label: 'ليمون', detail: '4 حبات' },
    bread: { label: 'خبز عربي' },
    milk: { label: 'لبن', detail: 'علبتان' },
    candles: { label: 'شموع' },
    added: 'أُضيف الكبريت إلى القائمة',
  },
});

const watchRoomsText = translated({
  en: {
    title: 'At home',
    kitchen: 'Kitchen',
    hall: 'Hall',
    reading: 'Reading lamp',
    porch: 'Porch',
  },
  ar: {
    title: 'البيت',
    kitchen: 'المطبخ',
    hall: 'المدخل',
    reading: 'مصباح القراءة',
    porch: 'الشرفة',
  },
});

const watchFlourText = translated({
  en: {
    title: 'Amount',
    label: 'Flour',
    detail: 'For two loaves',
    grams: (amount: number) => `${amount} g`,
  },
  ar: {
    title: 'الكمية',
    label: 'الطحين',
    detail: 'لرغيفين',
    grams: (amount: number) => `${amount} غ`,
  },
});

const watchDoorText = translated({
  en: { title: 'Door code', label: 'Door code', wrong: 'Wrong code', open: 'The door is open' },
  ar: { title: 'رمز الباب', label: 'رمز الباب', wrong: 'الرمز غير صحيح', open: 'الباب مفتوح' },
});

export {
  watchCalendarText,
  watchCallText,
  watchDayText,
  watchDoorText,
  watchFlourText,
  watchMusicText,
  watchNoteText,
  watchRoomsText,
  watchShoppingText,
  watchTasksText,
};
