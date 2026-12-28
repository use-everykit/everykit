import { arabicCount } from './arabicCount';
import { translated } from './translated';

const iconsText = translated({
  en: {
    search: 'Search',
    count: (count: number) => (count === 1 ? '1 icon' : `${count} icons`),
    style: 'Style',
    styles: { line: 'Line', tint: 'Tint', solid: 'Solid' },
    none: 'No icon has that in its name.',
  },
  ar: {
    search: 'البحث بالاسم الإنجليزي',
    count: (count: number) =>
      arabicCount(count, {
        none: 'لا أيقونات',
        one: 'أيقونة واحدة',
        two: 'أيقونتان',
        few: 'أيقونات',
        many: 'أيقونة',
        hundreds: 'أيقونة',
      }),
    style: 'النمط',
    styles: { line: 'خطوط', tint: 'مظلّل', solid: 'ممتلئ' },
    none: 'لا توجد أيقونة بهذا الاسم.',
  },
});

export { iconsText };
