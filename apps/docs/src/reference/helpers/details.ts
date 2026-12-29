import { type Details } from '@/catalog';

const details: Readonly<Record<string, Details>> = {
  createTheme: {
    notes: [
      '`brand` and `accent` have to be hex colors with three or six digits, such as `#4a1942`. Anything else throws an error.',
      '`light` and `dark` replace single colors. The rest is worked out from the brand color.',
      'Call it outside of your components, so that the colors are worked out once.',
      'Corners you leave out are 17 points on the outside and 4 where parts of a group meet.',
    ],
    related: ['extendTheme', 'themes', 'EverykitProvider', 'contrast'],
  },
  extendTheme: {
    notes: [
      'It returns a new theme and leaves the one you pass as it is.',
      'When a new `primary`, `accent`, `tint` or `bad` makes the text on it hard to read, the text color changes too, unless you pass one.',
      'Colors can be hex, a name or `rgb()`. The contrast can only be checked for hex colors.',
      '[Theme maker](/guides/theme-maker) shows your changes as you make them and writes the code.',
    ],
    related: ['themes', 'createTheme', 'contrast', 'useTheme'],
  },
  themes: {
    notes: [
      'The provider uses `themes.aubergine` when it gets no theme.',
      'To change colors, corners or fonts of one, use `extendTheme`.',
      '`mono` is black and white. `mono` and `midnight` have a black page in dark mode.',
    ],
    related: ['extendTheme', 'createTheme', 'EverykitProvider'],
  },
  contrast: {
    notes: [
      'WCAG asks for 4.5 for normal text, and for 3 for large text and icons.',
      'Both colors have to be hex colors with three or six digits, such as `#4a1942`. Anything else throws an error.',
      'The order of the two colors does not matter.',
    ],
    related: ['createTheme', 'themes', 'ColorMixer', 'Swatches'],
  },
  numberFormatter: {
    notes: [
      'It takes the options of `Intl.NumberFormat`.',
      'Hermes on iOS ignores the digits that a language tag asks for. This helper writes them itself.',
      'Formatters are kept, so calling it while rendering costs little.',
    ],
    related: ['useNumber', 'dateFormatter', 'useLocale', 'MoneyField'],
  },
  dateFormatter: {
    notes: [
      'Dates use the Gregorian calendar in every language, unless the language tag names another one.',
      'Pass `timeZone` in the options to show the time of another place.',
      'Formatters are kept, so calling it while rendering costs little.',
    ],
    related: ['numberFormatter', 'useLocale', 'DateField'],
  },
  localizeDigits: {
    notes: [
      'In Arabic digits the marks change too, so `1,250.5%` becomes `١٬٢٥٠٫٥٪`.',
      'It leaves alone what is marked with `isolate` or `verbatim`.',
      'A text comes back as it is when the language uses 0 to 9.',
    ],
    related: ['localizeTexts', 'verbatim', 'numberFormatter', 'useNumber'],
  },
  localizeTexts: {
    notes: [
      'It goes through nested objects and lists. A text that is a function is changed when you call it.',
      'Texts with digits that you pass to such a function keep them. Numbers are changed.',
      'The provider already does this for the labels you give it.',
    ],
    related: ['localizeDigits', 'verbatim', 'EverykitProvider', 'useLabels'],
  },
  isolate: {
    notes: [
      'The marks around the text are invisible, but they count in its length and in comparisons. Use it only for text on the screen.',
      'A text that is already marked is not marked again.',
    ],
    related: ['verbatim', 'LeftToRight', 'localizeDigits', 'EverykitProvider'],
  },
  verbatim: {
    notes: [
      'The marks around the text are invisible, but they stay in the string. Copy the original and not the marked text.',
      '`localizeDigits` and `localizeTexts` skip what is marked.',
    ],
    related: ['isolate', 'localizeDigits', 'LeftToRight'],
  },
  englishLabels: {
    notes: [
      'You do not have to translate all of them. Pass the ones you have to `labels` of the provider, and the rest stays in English.',
      'Some are functions, such as `nextOf`, which takes a step and a count.',
    ],
    related: ['arabicLabels', 'useLabels', 'EverykitProvider'],
  },
  arabicLabels: {
    notes: [
      'Pass `locale` and `direction` to the provider as well. The labels alone do not turn the page around.',
    ],
    related: ['englishLabels', 'useLabels', 'EverykitProvider', 'localizeDigits'],
  },
  isIban: {
    notes: [
      'It cannot tell whether the account exists.',
      'Every country has its own length, which is checked as well.',
    ],
    related: ['IbanField', 'CardField'],
  },
  passwordLevel: {
    notes: [
      'The levels start at 5, 7, 9 and 12 characters. The same character counts twice at the most.',
      'Passwords made of digits only, or that start with a common word such as `password` or `qwerty`, never get more than 1.',
    ],
    related: ['PasswordField'],
  },
  tipOn: {
    notes: [
      'The amounts are rounded to cents, so it does not suit currencies with three decimals.',
    ],
    related: ['TipPicker', 'BillSplit', 'numberFormatter'],
  },
  initials: {
    notes: ['A name with one word gives one letter. Words in the middle are left out.'],
    related: ['Avatar'],
  },
  cropArea: {
    notes: [
      'Pass the size of the original photo in pixels, not the size on the screen. `shape` is the width divided by the height.',
      'It only gives `left`, `top`, `width` and `height`. Cut the photo with a library such as `expo-image-manipulator`, or on your server.',
    ],
    related: ['CropField', 'WHOLE_PHOTO'],
  },
  WHOLE_PHOTO: {
    notes: [
      'The part has the shape of the `CropField`. The edges are still cut when the photo has another shape.',
    ],
    related: ['CropField', 'cropArea'],
  },
  closestTextSize: {
    notes: [
      'The steps of the picker are 1, 1.35 and 1.7. A phone set to 1.2 gives 1.35.',
      '`PixelRatio.getFontScale()` of React Native tells the text size of the phone.',
    ],
    related: ['TextSizePicker', 'Text'],
  },
  drawings: {
    notes: [
      'Each icon is a list of shapes on a grid of 24 by 24. The `Icon` component draws them.',
      '`IconName` is the type of the names.',
    ],
    related: ['Icon', 'IconButton'],
  },
  PART_GAP: {
    notes: ['It is 2 points, and 6 on a TV to make room for the focus ring.'],
    related: ['Group', 'gapForRing', 'usePlaceStyle'],
  },
  BUTTON_GAP: {
    notes: [
      'It is 4 points, and 6 on a TV to make room for the focus ring.',
      'The rows and tabs of the library already have it. Use it as the `gap` of a menu that you build yourself.',
    ],
    related: ['PART_GAP', 'gapForRing', 'SideMenu', 'Pressable'],
  },
  gapForRing: {
    notes: ['On a TV the gap is at least 6 points. Elsewhere you get back the number you pass.'],
    related: ['BUTTON_GAP', 'PART_GAP', 'RING_ROOM', 'Pressable'],
  },
  RING_ROOM: {
    notes: [
      'It adds 8 points of padding at the sides and takes them back with a negative margin, so the text stays in line with what is above it.',
      'Spread it first when you set a margin, a padding or a radius of your own.',
    ],
    related: ['Pressable', 'gapForRing', 'OVER_RING'],
  },
  OVER_RING: {
    notes: [
      'On an Apple TV it moves the view closer with a transform, as a changed `zIndex` would lose the focus there. Do not add a `transform` of your own to the same view.',
    ],
    related: ['RING_ROOM', 'gapForRing', 'Pressable', 'Badge'],
  },
  giveFocus: {
    notes: [
      'Without a TV it calls `focus()` of the view.',
      'It accepts `null`, so a ref can be passed without a check.',
      'For something that opens over the page, `FirstFocus` and `useFirstFocus` do this for you.',
    ],
    related: ['useFirstFocus', 'useBorrowedFocus', 'FirstFocus', 'takeFocus'],
  },
  takeFocus: {
    notes: [
      'On a Mac `focus()` does nothing for a plain view, so a command of its own is sent there.',
      'For the remote of a TV use `giveFocus`.',
    ],
    related: ['giveFocus', 'Pressable', 'Menu'],
  },
  listenToRemote: {
    notes: [
      'It returns a function that ends it, which you can return from an effect.',
      '`eventKeyAction` is 0 when a button goes down and 1 when it comes up. Swipes have none.',
      'It hears the remote wherever the focus is. A browser and a phone without a keyboard send nothing.',
    ],
    related: ['giveFocus', 'isAppleTv', 'Slider', 'FocusArea'],
  },
  claimKeys: {
    notes: [
      'It only names the keys. Handle them in `onKeyDown` of the same view.',
      'On other platforms it returns no props.',
    ],
    related: ['takeFocus', 'CommandSearch', 'Pressable'],
  },
  inputReach: {
    notes: [
      'A Mac writes at the top of a tall input. Keep the input as tall as its text and center it in the box, and this makes the space around it react to clicks.',
      'It reaches 16 points up and down. On other platforms it has no props.',
    ],
    related: ['TextInput', 'useInputRing', 'TextField'],
  },
  isAppleTv: {
    notes: [
      'For any TV, Android included, use `Platform.isTV` of React Native.',
      'The keyboard of an Apple TV has no key for a new line, which is why the example has one line there.',
    ],
    related: ['listenToRemote', 'stillOnTv', 'FocusArea', 'isWatch'],
  },
  isWatch: {
    notes: [
      'It is false on an Apple Watch, where React Native does not run.',
      'The watch parts look the same on a phone. Use this to choose which screen to show.',
    ],
    related: ['WatchScreen', 'WatchList', 'useWatchShape', 'isAppleTv'],
  },
  centeredOnTv: {
    notes: [
      'Every `Pressable` and button of the library already has it. Put it around a card to keep the text above a button on the screen as well.',
      'On other platforms it has no props.',
    ],
    related: ['centersRowsOnTv', 'stillOnTv', 'ScrollView', 'Pressable'],
  },
  centersRowsOnTv: {
    notes: [
      'Spread it on the `ScrollView`. The rows need `centeredOnTv`, which the rows of the library have.',
      'On other platforms it has no props.',
    ],
    related: ['centeredOnTv', 'ScrollView', 'ListItem'],
  },
  stillOnTv: {
    notes: [
      '`Pressable` of the library already has it. You need it for a `Pressable` from React Native.',
      'Without the tilt nothing shows the focus, so draw a border or a ring yourself.',
      'On other platforms it has no props.',
    ],
    related: ['Pressable', 'centeredOnTv', 'isAppleTv'],
  },
};

export { details };
