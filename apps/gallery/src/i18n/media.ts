import { translated } from './translated';

const mediaText = translated({
  en: {
    song: {
      title: 'Moss on the north side',
      artist: 'Tove Lindqvist',
      lyrics: [
        { start: 58, text: 'You left the porch light burning' },
        { start: 64, text: 'And a note about the cat' },
        { start: 70, text: 'Said the river would be turning' },
        { start: 77, text: 'And you would be home after that' },
        { start: 83, text: 'So I put the kettle on again' },
      ],
    },
    player: 'Audio player',
    mini: { title: 'Mini player', opens: 'Opens the large player' },
    lyrics: 'Lyrics',
    voice: 'Voice note',
    episode: {
      section: 'Episode with chapters',
      title: 'Why lifts have mirrors',
      detail: 'Small Machines, episode 41',
      chapters: {
        complaint: 'A complaint from 1853',
        waiting: 'Waiting feels longer standing still',
        trick: 'The mirror trick',
        elsewhere: 'Where else it works',
      },
    },
    video: {
      title: 'Video controls',
      caption: 'The tide turns at ten past three.',
      fills: 'Fills the screen',
    },
    beforeAfter: 'Before and after',
    lunch: {
      title: 'Tagged photo',
      label: 'Lunch on the table',
      tart: { title: 'Plum tart', detail: 'Recipe on page 62, half the sugar' },
      coffee: { title: 'Coffee', detail: 'From the roaster in Leith' },
      bread: { title: 'Rye bread', detail: 'Two days old, toast it' },
    },
    album: {
      section: 'Album',
      title: 'Lofoten, August',
      photos: {
        tent: 'Tent below two mountains',
        wood: 'Sun behind the trees',
        boat: 'Boat at sea',
        town: 'Houses by the harbour',
        lunch: 'Lunch from above',
      },
    },
  },
  ar: {
    song: {
      title: 'ضوء على الشرفة',
      artist: 'تالا لبيب',
      lyrics: [
        { start: 58, text: 'تركتَ ضوء الشرفة مشتعلًا' },
        { start: 64, text: 'وورقةً توصي بالقطة' },
        { start: 70, text: 'قلتَ إن النهر سيهدأ' },
        { start: 77, text: 'وإنك بعدها ستعود' },
        { start: 83, text: 'فوضعتُ الشاي على النار من جديد' },
      ],
    },
    player: 'مشغّل الصوت',
    mini: { title: 'مشغّل صغير', opens: 'يُفتح المشغّل الكبير' },
    lyrics: 'كلمات الأغنية',
    voice: 'رسالة صوتية',
    episode: {
      section: 'حلقة بفصول',
      title: 'لماذا في المصاعد مرايا؟',
      detail: 'آلات صغيرة، الحلقة 41',
      chapters: {
        complaint: 'شكوى من عام 1853',
        waiting: 'الانتظار أطول حين نقف',
        trick: 'حيلة المرآة',
        elsewhere: 'أين تنجح أيضًا',
      },
    },
    video: {
      title: 'أزرار الفيديو',
      caption: 'يبدأ الجَزْر عند الثالثة وعشر دقائق.',
      fills: 'يملأ الفيديو الشاشة',
    },
    beforeAfter: 'قبل وبعد',
    lunch: {
      title: 'صورة عليها علامات',
      label: 'الغداء على الطاولة',
      tart: { title: 'فطيرة التين', detail: 'الوصفة في الصفحة 62، بنصف السكر' },
      coffee: { title: 'قهوة', detail: 'من محمصة الحي' },
      bread: { title: 'خبز الشعير', detail: 'عمره يومان، حمّصه قليلًا' },
    },
    album: {
      section: 'ألبوم',
      title: 'رحلة الصيف',
      photos: {
        tent: 'خيمة بين جبلين',
        wood: 'الشمس خلف الأشجار',
        boat: 'قارب في البحر',
        town: 'بيوت عند المرفأ',
        lunch: 'الغداء من الأعلى',
      },
    },
  },
});

export { mediaText };
