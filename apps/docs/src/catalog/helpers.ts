import { type CatalogGroup } from './types';

const helpers: CatalogGroup = {
  slug: 'helpers',
  title: 'Helpers',
  icon: 'tools',
  summary: 'Formats, checks and constants that the components use themselves.',
  entries: {
    createTheme: {
      summary:
        'Builds a theme with light and dark colors from one brand color, or with any color of your own.',
      keywords: 'custom theme brand color palette dark mode branding',
    },
    extendTheme: {
      summary:
        'Changes any color, the corners or the fonts of a finished theme, in light and in dark.',
      keywords: 'customize override colors theme change palette tokens',
    },
    themes: {
      summary:
        '21 ready themes, from aubergine to black and white, each with light and dark colors.',
      keywords: 'presets color scheme palette dark default theme black white oled',
    },
    contrast: {
      summary:
        'The WCAG contrast ratio of two hex colors, to check if text can be read on a background.',
      keywords: 'accessibility wcag color ratio readable a11y',
    },
    numberFormatter: {
      summary:
        'Formats numbers, money and percentages for a language, with the right digits on every platform.',
      keywords: 'currency intl format money percent decimal',
    },
    dateFormatter: {
      summary: 'Formats dates and times for a language, with the options of `Intl.DateTimeFormat`.',
      keywords: 'date time intl format weekday month',
    },
    localizeDigits: {
      summary:
        'Writes the numbers in a finished text with the digits of a language, such as ١٢ for 12.',
      keywords: 'arabic numerals digits i18n convert',
    },
    localizeTexts: {
      summary:
        'Changes the digits in all translations of an app at once, also in texts that are functions.',
      keywords: 'translations arabic numerals strings i18n object',
    },
    isolate: {
      summary:
        'Keeps a name or an amount in order inside a sentence that is written in the other direction.',
      keywords: 'bidi rtl arabic mixed text unicode direction',
    },
    verbatim: {
      summary:
        'Marks a code or a phone number so that it runs from left to right and keeps its digits.',
      keywords: 'phone number code url rtl ltr digits',
    },
    englishLabels: {
      summary:
        'All the English words that components say on their own, as a list to translate from.',
      keywords: 'translations strings default text i18n localization',
    },
    arabicLabels: {
      summary:
        'Arabic translations of everything that components say on their own, to pass to the provider.',
      keywords: 'arabic translation rtl i18n strings localization',
    },
    isIban: {
      summary: 'Checks the length and the check digits of an international bank account number.',
      keywords: 'validate bank account iban checksum validation',
    },
    passwordLevel: {
      summary:
        'Rates a password from 0 to 4 by its length, for the strength bar of a `PasswordField`.',
      keywords: 'strength meter password security score weak strong',
    },
    tipOn: {
      summary: 'Works out the tip and the total for a restaurant bill, and can round the total up.',
      keywords: 'gratuity calculator bill restaurant percent round',
    },
    initials: {
      summary: 'The first letters of the first and last word of a name, as an `Avatar` shows them.',
      keywords: 'avatar monogram letters name abbreviation',
    },
    cropArea: {
      summary: 'Turns the value of a `CropField` into the pixels to cut out of the photo.',
      keywords: 'image crop pixels resize photo rectangle',
    },
    WHOLE_PHOTO: {
      summary: 'The crop to start with in a `CropField`. It shows as much of the photo as fits.',
      keywords: 'crop default reset image photo initial',
    },
    closestTextSize: {
      summary:
        'Finds the step of a `TextSizePicker` that is nearest to the text size of the phone.',
      keywords: 'font scale accessibility dynamic type large text',
    },
    drawings: {
      summary: 'The SVG paths of all icons by name, for an icon search or a list of names.',
      keywords: 'icons svg paths list names icon set',
    },
    PART_GAP: {
      summary:
        'The space between the parts of a `Group` in points, for when you work out a height yourself.',
      keywords: 'spacing gap group constant list height',
    },
    BUTTON_GAP: {
      summary:
        'The space between buttons that are not joined, so that the pointer on one does not run into the next.',
      keywords: 'spacing gap buttons menu list hover constant',
    },
    gapForRing: {
      summary:
        'Widens the gap between buttons on a TV, so that the focus ring of one does not touch the next.',
      keywords: 'tv spacing focus ring gap buttons',
    },
    RING_ROOM: {
      summary:
        'A style that leaves room for the focus ring around a text button without a background.',
      keywords: 'focus outline padding link button tv keyboard',
    },
    OVER_RING: {
      summary:
        'A style for a button or badge that lies on top of rows, so that their focus ring stays below it.',
      keywords: 'z index zindex overlay focus tv layer',
    },
    giveFocus: {
      summary: 'Moves the focus of a TV remote to a view, such as the first item of a list.',
      keywords: 'tv remote focus programmatic requesttvfocus',
    },
    takeFocus: {
      summary: 'Moves the keyboard focus to a button or a row, also on a Mac.',
      keywords: 'keyboard focus macos programmatic accessibility',
    },
    listenToRemote: {
      summary:
        'Listens to the buttons and swipes of a TV remote, on an Apple TV and an Android TV.',
      keywords: 'tv remote keys dpad events siri play pause',
    },
    claimKeys: {
      summary: 'Tells a Mac which keys a view handles itself, so that they do not scroll the page.',
      keywords: 'macos keyboard arrow keys shortcuts keydown beep',
    },
    inputReach: {
      summary:
        'Lets people click above and below the text of an input on a Mac and still start to type.',
      keywords: 'macos text input click area hitslop',
    },
    isAppleTv: {
      summary: 'True when the app runs on an Apple TV, for the few things that differ there.',
      keywords: 'tvos platform check detect television',
    },
    isWatch: {
      summary: 'True when the app runs on a Wear OS watch, to show less text or a smaller layout.',
      keywords: 'wear os smartwatch platform check detect',
    },
    centeredOnTv: {
      summary:
        'Makes an Apple TV scroll until the whole view is in the middle of the screen when it has the focus.',
      keywords: 'tvos scroll snap focus center row',
    },
    centersRowsOnTv: {
      summary: 'Makes a small list on an Apple TV scroll to whole rows and not stop halfway.',
      keywords: 'tvos scroll snap list rows',
    },
    stillOnTv: {
      summary:
        'Stops an Apple TV from tilting a view that has the focus, for buttons you build yourself.',
      keywords: 'tvos parallax tilt focus effect disable',
    },
  },
};

export { helpers };
