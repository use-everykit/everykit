import { translated } from './translated';

const pickersText = translated({
  en: {
    glaze: {
      title: 'Glaze',
      names: { plum: 'Plum', sea: 'Sea', moss: 'Moss', brick: 'Brick', oat: 'Oat' },
    },
    shoes: {
      title: 'Shoe size',
      soldOut: 'Next batch in two weeks',
      usual: (size: number) => `You kept a ${size} the last two times`,
      fit: 'These run true to size',
      weWrite: (size: number) => `We will write when the ${size} is back`,
    },
    shirt: {
      title: 'Shirt',
      label: 'Shirt and size',
      names: { home: 'Home', away: 'Away', keeper: 'Keeper' },
    },
    guests: {
      title: 'Who is coming?',
      label: 'Guests',
      kinds: {
        adults: { label: 'Adults', detail: '18 and over' },
        children: { label: 'Children', detail: 'Cots are free' },
        pets: { label: 'Pets', detail: 'Two at most' },
      },
      full: 'The house is full',
      spareBeds: (beds: number) => `Beds to spare: ${beds}`,
    },
    train: {
      title: 'Coach 7',
      label: 'Seats in coach 7',
      none: 'Pick up to two seats',
      seats: (seats: readonly string[]) => `Seats: ${seats.join(', ')}`,
    },
    rights: {
      title: 'Who can do what',
      label: 'Permissions',
      jobs: { owner: 'Owner', baker: 'Baker', till: 'Till' },
      names: {
        orders: 'See orders',
        prices: 'Change prices',
        refunds: 'Give refunds',
        recipes: 'Edit recipes',
      },
    },
    august: {
      title: (month: string) => `Where to go in ${month}`,
      places: {
        lake: 'Lake Bled',
        hut: 'Tatra hut',
        grandma: 'Grandma in Bari',
        home: 'Stay home, paint',
      },
    },
    club: {
      title: 'Club money',
      parts: {
        pitch: 'Pitch rent',
        youth: 'Youth team',
        kit: 'Kit and balls',
        bus: 'Bus to away games',
      },
    },
  },
  ar: {
    glaze: {
      title: 'لون الطلاء',
      names: { plum: 'برقوقي', sea: 'بحري', moss: 'أخضر داكن', brick: 'قرميدي', oat: 'رملي' },
    },
    shoes: {
      title: 'مقاس الحذاء',
      soldOut: 'تصل الدفعة القادمة بعد أسبوعين',
      usual: (size: number) => `اخترت المقاس ${size} في آخر مرتين`,
      fit: 'المقاسات مطابقة للمعتاد',
      weWrite: (size: number) => `سنراسلك عندما يتوفر المقاس ${size}`,
    },
    shirt: {
      title: 'القميص',
      label: 'القميص ومقاسه',
      names: { home: 'الأساسي', away: 'الاحتياطي', keeper: 'الحارس' },
    },
    guests: {
      title: 'من سيأتي؟',
      label: 'الضيوف',
      kinds: {
        adults: { label: 'البالغون', detail: '18 سنة فأكثر' },
        children: { label: 'الأطفال', detail: 'سرير الرضيع مجاني' },
        pets: { label: 'الحيوانات الأليفة', detail: 'اثنان على الأكثر' },
      },
      full: 'امتلأ البيت',
      spareBeds: (beds: number) => `الأسرّة المتبقية: ${beds}`,
    },
    train: {
      title: 'العربة 7',
      label: 'مقاعد العربة 7',
      none: 'اختر مقعدًا أو مقعدين',
      seats: (seats: readonly string[]) => `المقاعد: ${seats.join('، ')}`,
    },
    rights: {
      title: 'من يستطيع ماذا',
      label: 'الصلاحيات',
      jobs: { owner: 'المالك', baker: 'الخبّاز', till: 'الصندوق' },
      names: {
        orders: 'عرض الطلبات',
        prices: 'تغيير الأسعار',
        refunds: 'ردّ المبالغ',
        recipes: 'تعديل الوصفات',
      },
    },
    august: {
      title: (month: string) => `أين نذهب في ${month}؟`,
      places: {
        lake: 'وادي رم',
        hut: 'كوخ في جبال الأطلس',
        grandma: 'بيت الجدة في صيدا',
        home: 'نبقى ونطلي البيت',
      },
    },
    club: {
      title: 'ميزانية النادي',
      parts: {
        pitch: 'إيجار الملعب',
        youth: 'فريق الناشئين',
        kit: 'الملابس والكرات',
        bus: 'حافلة المباريات الخارجية',
      },
    },
  },
});

export { pickersText };
