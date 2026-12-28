import { type CatalogGroup } from './types';

const base: CatalogGroup = {
  slug: 'base',
  title: 'Base',
  icon: 'layers',
  summary: 'Text, groups, scrolling and the provider that the rest of the library stands on.',
  entries: {
    EverykitProvider: {
      summary:
        'Goes around the app once and sets the theme, dark mode, language and text direction.',
      keywords: 'theme provider setup context locale rtl darkmode',
    },
    Text: {
      summary:
        'Text in six sizes, two weights and the colors of the theme. Headings get their role.',
      keywords: 'typography heading title label paragraph font',
    },
    Icon: {
      summary: 'One of 348 SVG icons, drawn as a line, tinted or solid, with an optional mark.',
      keywords: 'svg icons symbol glyph pictogram vector',
    },
    Group: {
      summary:
        'Joins buttons, rows and cards into one block, with round corners on the outside only.',
      keywords: 'button group stack list section layout row column',
    },
    Notice: {
      summary: 'A short message on a colored background, for a warning, an error or good news.',
      keywords: 'alert banner callout warning error info message',
    },
    Pressable: {
      summary:
        "React Native's `Pressable` with a hover style and a focus ring for keyboards and TVs.",
      keywords: 'touchable button hover focus ring press tap',
    },
    TextInput: {
      summary:
        "React Native's `TextInput`, for a field of your own that also works on an Apple TV.",
      keywords: 'text field input custom keyboard tvos',
    },
    ScrollView: {
      summary:
        "React Native's `ScrollView` that keeps fields above the keyboard and sliders usable.",
      keywords: 'scroll keyboard avoiding insets scrollable page',
    },
    Overlay: {
      summary: 'The dimmed layer under dialogs and sheets, for building a modal of your own.',
      keywords: 'modal backdrop scrim lightbox popup layer',
    },
    LeftToRight: {
      summary: 'Keeps keypads, maps and floor plans from being mirrored in Arabic and Hebrew.',
      keywords: 'ltr rtl direction mirror arabic hebrew bidi',
    },
    FocusArea: {
      summary:
        'A part of the page that the remote of an Apple TV can always reach. A `View` elsewhere.',
      keywords: 'tvos focus guide remote tv navigation siri',
    },
    FirstFocus: {
      summary: 'Puts the focus of a TV remote on the selected option when a panel opens.',
      keywords: 'initial focus autofocus tv remote d-pad preferred',
    },
  },
};

export { base };
