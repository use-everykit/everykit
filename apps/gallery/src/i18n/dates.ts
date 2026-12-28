import { translated } from './translated';

const datesText = translated({
  en: {
    stay: 'Calendar for a stay',
    visit: { title: 'Calendar for one day', note: 'The museum is closed on Mondays.' },
    fields: {
      title: 'Date fields',
      arrive: 'Arrive',
      leave: 'Leave',
      collect: 'Collect the bowls',
      collectHint: 'They are fired by Wednesday',
      returnCar: 'Bring the car back',
      returnCarError: 'Choose a day before you go on',
    },
    birth: { title: 'Date of birth', label: 'When were you born?' },
    times: { title: 'Time fields', alarm: 'Wake me at', ferry: 'Last ferry' },
    grid: 'Time grid',
    slots: { title: 'Time slots', label: 'Haircut on Thursday' },
    parts: {
      title: 'Part of the day',
      label: 'When can the plumber come?',
      morning: 'Morning',
      noon: 'Noon',
      afternoon: 'Afternoon',
      evening: 'Evening',
    },
    countdown: {
      title: 'Countdown',
      label: (days: number): string =>
        days === 1 ? 'day until the night ferry' : 'days until the night ferry',
      detail: 'From Stockholm, pier 4',
      passports: 'Two passports to renew',
    },
    clocks: {
      title: 'Clocks in other places',
      recife: { name: 'Recife', detail: 'Grandma' },
      tromso: { name: 'Tromsø', detail: 'Sven, on nights' },
      kathmandu: { name: 'Kathmandu', detail: 'Anjali' },
      sapporo: { name: 'Sapporo', detail: 'The Ota office' },
    },
  },
  ar: {
    stay: 'تقويم لحجز إقامة',
    visit: { title: 'تقويم ليوم واحد', note: 'المتحف مغلق أيام الاثنين.' },
    fields: {
      title: 'حقول التاريخ',
      arrive: 'الوصول',
      leave: 'المغادرة',
      collect: 'استلام الزبديات',
      collectHint: 'تخرج من الفرن قبل الأربعاء',
      returnCar: 'إعادة السيارة',
      returnCarError: 'اختر يومًا للمتابعة',
    },
    birth: { title: 'تاريخ الميلاد', label: 'متى وُلدت؟' },
    times: { title: 'حقول الوقت', alarm: 'أيقظني عند', ferry: 'آخر عبّارة' },
    grid: 'شبكة الأوقات',
    slots: { title: 'مواعيد متاحة', label: 'قص الشعر يوم الخميس' },
    parts: {
      title: 'فترات اليوم',
      label: 'متى يستطيع السبّاك أن يأتي؟',
      morning: 'الصباح',
      noon: 'الظهيرة',
      afternoon: 'العصر',
      evening: 'المساء',
    },
    countdown: {
      title: 'العد التنازلي',
      label: (days) => {
        if (days === 1) return 'يوم على موعد العبّارة الليلية';
        const unit = days % 100 >= 3 && days % 100 <= 10 ? 'أيام' : 'يومًا';
        return `${unit} على موعد العبّارة الليلية`;
      },
      detail: 'من ميناء العقبة، الرصيف 4',
      passports: 'جوازا سفر بحاجة إلى تجديد',
    },
    clocks: {
      title: 'الوقت في أماكن أخرى',
      recife: { name: 'ريسيفي', detail: 'جدتي' },
      tromso: { name: 'ترومسو', detail: 'سيف، يعمل ليلًا' },
      kathmandu: { name: 'كاتماندو', detail: 'أمجد' },
      sapporo: { name: 'سابورو', detail: 'مكتب الشركة' },
    },
  },
});

export { datesText };
