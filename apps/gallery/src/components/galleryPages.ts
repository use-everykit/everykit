import { type IconName } from '@everykit/ui';

import { type homeText } from '@/i18n';

interface GalleryPage {
  readonly icon: IconName;
  readonly name: keyof (typeof homeText)['en']['pages'];
}

const GALLERY_PAGES: readonly GalleryPage[] = [
  { icon: 'hand', name: 'buttons' },
  { icon: 'layers', name: 'overlays' },
  { icon: 'columns', name: 'navigation' },
  { icon: 'window', name: 'headers' },
  { icon: 'keyboard', name: 'fields' },
  { icon: 'coins', name: 'money' },
  { icon: 'sliders', name: 'choices' },
  { icon: 'grid', name: 'pickers' },
  { icon: 'list', name: 'content' },
  { icon: 'users', name: 'people' },
  { icon: 'table', name: 'tables' },
  { icon: 'chart-bar', name: 'charts' },
  { icon: 'calendar', name: 'dates' },
  { icon: 'clock', name: 'schedule' },
  { icon: 'bell', name: 'messages' },
  { icon: 'warn', name: 'problems' },
  { icon: 'image', name: 'media' },
  { icon: 'plane', name: 'travel' },
  { icon: 'sun', name: 'weather' },
  { icon: 'heart', name: 'health' },
  { icon: 'trophy', name: 'sports' },
  { icon: 'briefcase', name: 'work' },
  { icon: 'edit', name: 'capture' },
  { icon: 'compass', name: 'guides' },
  { icon: 'watch', name: 'watch' },
  { icon: 'star', name: 'icons' },
];

export { GALLERY_PAGES, type GalleryPage };
