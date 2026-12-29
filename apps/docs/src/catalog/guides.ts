import { type GuidePage } from './types';

const GUIDES: readonly GuidePage[] = [
  {
    title: 'Installation',
    searchTitle: 'Install Everykit in Expo or React Native',
    path: '/guides/installation',
    icon: 'download',
    summary: 'The packages Everykit needs, the provider around your app, and a first screen.',
    keywords: 'install setup npm expo getting started quick start provider',
  },
  {
    title: 'New project',
    searchTitle: 'Start a React Native app with Everykit',
    path: '/guides/new-project',
    icon: 'sparkle',
    summary:
      'Create an app for Android, iPhone, the web, a computer, a TV or a watch, from an empty folder.',
    keywords: 'create expo app start from scratch template init getting started tutorial',
  },
  {
    title: 'Existing app',
    searchTitle: 'Add Everykit to a React Native app',
    path: '/guides/existing-app',
    icon: 'plus',
    summary:
      'Add Everykit to an app you already have, one screen at a time, and keep your brand and fonts.',
    keywords: 'migrate adopt integrate bare react native cli add react navigation upgrade',
  },
  {
    title: 'Themes',
    searchTitle: 'React Native themes and dark mode',
    path: '/guides/themes',
    icon: 'palette',
    summary: '21 finished themes, a theme from one brand color, and how to change every color.',
    keywords:
      'colors dark mode black white design tokens brand accent corners styling custom palette',
  },
  {
    title: 'Theme maker',
    searchTitle: 'Theme generator for React Native',
    path: '/guides/theme-maker',
    icon: 'sliders',
    summary: 'Mix the colors of a theme in light and dark, check the contrast and copy the code.',
    keywords: 'color generator editor customize palette contrast tool playground',
  },
  {
    title: 'Fonts',
    searchTitle: 'Custom fonts in React Native',
    path: '/guides/fonts',
    icon: 'text-size',
    summary: 'Load your own font family with expo-font, and use a different one for each language.',
    keywords: 'typography expo-font google fonts text size scaling',
  },
  {
    title: 'Layout with groups',
    searchTitle: 'Group rows and cards in React Native',
    path: '/guides/groups',
    icon: 'layers',
    summary: 'Join rows, cards and buttons into one block that is round on the outside only.',
    keywords: 'group corners spacing list row column',
  },
  {
    title: 'Icons',
    searchTitle: 'Icons for React Native and Expo',
    path: '/guides/icons',
    icon: 'search',
    summary:
      'Search all SVG icons of Everykit in three styles, and copy the code of the one you need.',
    keywords: 'svg icon set list names symbols',
  },
  {
    title: 'Languages',
    searchTitle: 'React Native RTL, Arabic and translations',
    path: '/guides/languages',
    icon: 'globe',
    summary: 'Translate labels, write numbers and dates the local way, and turn pages for Arabic.',
    keywords: 'i18n l10n rtl arabic translation locale numerals months intl localization',
  },
  {
    title: 'Accessibility',
    searchTitle: 'Accessible React Native components',
    path: '/guides/accessibility',
    icon: 'eye',
    summary: 'What works with screen readers, large text and a keyboard, and what you have to add.',
    keywords: 'a11y voiceover talkback wcag contrast aria screen reader',
  },
  {
    title: 'Mouse and keyboard',
    searchTitle: 'Hover and keyboard focus in React Native',
    path: '/guides/mouse-and-keyboard',
    icon: 'keyboard',
    summary:
      'Hover styles, focus rings, arrow keys and shortcuts on the web, on an iPad and on a Mac.',
    keywords: 'hover focus ring tab key shortcuts pointer',
  },
  {
    title: 'Performance',
    searchTitle: 'Fast lists and renders in React Native',
    path: '/guides/performance',
    icon: 'bolt',
    summary: 'How the components avoid extra renders, and how to keep long lists fast.',
    keywords: 'memo react compiler flatlist speed bundle size rerender',
  },
];

const PLATFORMS: readonly GuidePage[] = [
  {
    title: 'Android',
    searchTitle: 'React Native UI components for Android',
    path: '/platforms/android',
    icon: 'phone-device',
    summary: 'Phones, tablets and foldables with Android, large text and the back button.',
    keywords: 'phone tablet edge to edge keyboard back',
  },
  {
    title: 'iPhone and iPad',
    searchTitle: 'React Native UI components for iOS',
    path: '/platforms/ios',
    icon: 'tablet',
    summary: 'The small native part for iOS, swipes to go back, and a pointer on an iPad.',
    keywords: 'ios ipados pod install expo go swipe',
  },
  {
    title: 'Web',
    searchTitle: 'React Native components on the web',
    path: '/platforms/web',
    icon: 'globe',
    summary: 'Run the same components in a browser, with static HTML pages for search engines.',
    keywords: 'react native web browser ssr static rendering seo expo router',
  },
  {
    title: 'Windows and Linux',
    searchTitle: 'React Native on Windows and Linux',
    path: '/platforms/windows-and-linux',
    icon: 'desktop',
    summary: 'Turn an Expo app into a desktop app for Windows, Linux and the Mac with Electron.',
    keywords: 'electron desktop windows linux ubuntu installer exe appimage deb expo',
  },
  {
    title: 'Mac',
    searchTitle: 'React Native macOS components',
    path: '/platforms/mac',
    icon: 'laptop',
    summary:
      'Native Mac apps with React Native macOS, or the web version of your app with Electron.',
    keywords: 'macos desktop react native macos electron window dmg',
  },
  {
    title: 'Android TV',
    searchTitle: 'React Native components for Android TV',
    path: '/platforms/android-tv',
    icon: 'tv',
    summary:
      'Use every component with a remote on Android TV and Google TV, and list your app for TVs.',
    keywords: 'google tv leanback remote d-pad focus television',
  },
  {
    title: 'Apple TV',
    searchTitle: 'React Native tvOS components',
    path: '/platforms/apple-tv',
    icon: 'tv',
    summary: 'Set up React Native tvOS, sizes on a TV, and focus with the Siri Remote.',
    keywords: 'tvos siri remote focus television',
  },
  {
    title: 'Wear OS',
    searchTitle: 'React Native components for Wear OS',
    path: '/platforms/wear-os',
    icon: 'watch',
    summary: 'Build a watch app for Wear OS with round screens, the crown and the back button.',
    keywords: 'android wear smartwatch round crown rotary',
  },
];

export { GUIDES, PLATFORMS };
