import { type Details } from '@/catalog';

const details: Readonly<Record<string, Details>> = {
  useTheme: {
    notes: [
      'Without a provider it returns the light colors of `themes.aubergine`.',
      '`scheme` is always `light` or `dark`. It is never `system`.',
    ],
    related: ['createTheme', 'themes', 'EverykitProvider', 'usePlaceStyle'],
  },
  useLocale: {
    notes: [
      'The tag can carry more than the language, such as `ar-u-nu-latn` when the provider sets `numerals`. Pass it on as it is.',
      'Without a provider it returns `en`.',
    ],
    related: ['dateFormatter', 'numberFormatter', 'useLabels', 'EverykitProvider'],
  },
  useLabels: {
    notes: [
      'Some labels are functions, such as `labels.nextOf(2, 5)`.',
      'Without a provider they are in English.',
      'Words of your own app do not belong here. Keep them in your own translations.',
    ],
    related: ['englishLabels', 'arabicLabels', 'useLocale', 'EverykitProvider'],
  },
  useNumber: {
    notes: [
      'The formatter is kept for each locale and set of options, so calling the hook in every row of a list costs little.',
      "It takes the options of `Intl.NumberFormat`, such as `{ style: 'percent' }`.",
    ],
    related: ['numberFormatter', 'useLocale', 'localizeDigits', 'MoneyField'],
  },
  useWindowSize: {
    notes: [
      'On a Mac it gives the size of the page without the title bar, where `useWindowDimensions` of React Native can give the size of the screen.',
      'On the other platforms it is `useWindowDimensions`.',
    ],
    related: ['Panes', 'SideMenu', 'Overlay'],
  },
  usePlaceStyle: {
    notes: [
      'The outer corners take the radius you pass, or the one of the theme.',
      'Outside of a `Group` all four corners are round.',
      'In a row with `equal` the style also has `flex: 1`.',
    ],
    related: ['Group', 'PART_GAP', 'Card', 'useTheme'],
  },
  useInputRing: {
    notes: [
      'It returns `undefined` everywhere but on an Apple TV, so the box can take it as a style at all times.',
      'The fields of the library already have this ring. Use the hook for a box that you build around a `TextInput`.',
    ],
    related: ['TextInput', 'isAppleTv', 'inputReach', 'TextField'],
  },
  useFirstFocus: {
    notes: [
      'It only works inside a `FirstFocus`. An `Overlay` already has one around its content.',
      'Pass a ref to the element and whether it is the one to start on.',
      'The first chosen element gets the focus. Rows that appear later do not take it away.',
      'It does nothing without a TV.',
    ],
    related: ['FirstFocus', 'Overlay', 'giveFocus', 'useBorrowedFocus'],
  },
  useBorrowedFocus: {
    notes: [
      'Call it in the component that appears and goes, not in the page around it.',
      'It returns to the last button, row or field of the library that had the focus. It does not know about other views.',
      'Without a TV it does nothing.',
    ],
    related: ['useFirstFocus', 'giveFocus', 'FirstFocus', 'Overlay'],
  },
  useScrollDirection: {
    notes: [
      'The hook returns two styles, `style` and `contentContainerStyle`. Put both on the `ScrollView` or list.',
      'Both are left out on other platforms, and on a Mac in languages that run from left to right.',
    ],
    related: ['ScrollView', 'LeftToRight', 'Chips'],
  },
};

export { details };
