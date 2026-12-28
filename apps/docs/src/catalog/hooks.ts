import { type CatalogGroup } from './types';

const hooks: CatalogGroup = {
  slug: 'hooks',
  title: 'Hooks',
  icon: 'link',
  summary: 'Read the theme, the language and the window, or handle focus on a TV.',
  entries: {
    useTheme: {
      summary:
        'Returns the current colors, corners, fonts and scheme, to style components of your own.',
      keywords: 'dark mode colors theming context scheme palette',
    },
    useLocale: {
      summary:
        'Returns the language tag of the provider, to format dates and numbers in the language of the app.',
      keywords: 'language i18n localization region tag',
    },
    useLabels: {
      summary:
        'Reads the words that components say on their own, such as Close, in the language of the app.',
      keywords: 'translations strings i18n text localization',
    },
    useNumber: {
      summary:
        'Returns a function that writes numbers with the digits and the marks of the current language.',
      keywords: 'format digits locale percent thousands count',
    },
    useWindowSize: {
      summary:
        'The width and height of the window, for layouts that change between phone, tablet and desktop.',
      keywords: 'responsive breakpoint dimensions screen width resize',
    },
    usePlaceStyle: {
      summary:
        'Rounds the corners of your own component so that it joins its neighbors in a `Group`.',
      keywords: 'border radius corners segmented joined group style',
    },
    useInputRing: {
      summary:
        'A focus ring for the box around a text input on an Apple TV. Other platforms get no style.',
      keywords: 'tv focus outline text field tvos',
    },
    useFirstFocus: {
      summary: 'Puts the focus of a TV remote on the chosen row when a sheet or a dialog opens.',
      keywords: 'tv remote initial focus dialog selected',
    },
    useBorrowedFocus: {
      summary: 'Gives the focus of a TV remote back to the button that had it when a panel closes.',
      keywords: 'tv remote restore return focus panel',
    },
    useScrollDirection: {
      summary:
        'Styles that keep a list scrolling the right way on a Mac in right to left languages.',
      keywords: 'rtl macos horizontal scroll arabic mirror',
    },
  },
};

export { hooks };
