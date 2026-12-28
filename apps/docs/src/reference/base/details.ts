import { type Details } from '@/catalog';

const details: Readonly<Record<string, Details>> = {
  EverykitProvider: {
    notes: [
      'Toasts, confirms and action sheets open from here, so `useToast`, `useConfirm` and `useActionSheet` need it.',
      'The locale does not turn the page around. Set `direction` to `rtl` along with an Arabic locale.',
      'It does not load fonts. Load them with `expo-font` and pass the family names in the theme.',
      'On a Mac, dialogs and menus do not see a context of your own from below the provider. Put such a context above it.',
    ],
    related: ['createTheme', 'themes', 'arabicLabels', 'useTheme'],
    props: {
      children: 'Your app.',
      theme: 'From `createTheme`, or one of `themes`. The aubergine theme when left out.',
    },
  },
  Text: {
    notes: [
      'The variants `display`, `title` and `heading` get the role of a heading, which screen readers can jump between.',
      'Text grows with the text size of the phone. A display stops at 1.45 times its size and a title at 1.55 times.',
      'A number as the only child is written without a thousands separator, as it may be a year. Use `useNumber` for amounts.',
    ],
    related: ['useNumber', 'Link', 'RichText'],
    props: {
      variant: 'The size and the line height.',
      weight: 'Headings and labels are semibold unless set, everything else is regular.',
      color: 'The name of a color of the theme.',
    },
  },
  Icon: {
    notes: [
      'Arrows such as `next`, `back` and `send` turn around on a page that reads from right to left.',
      'An icon next to a text that says the same needs no `label`.',
      'For an icon that can be pressed, use `IconButton`.',
    ],
    related: ['IconButton', 'drawings', 'Text'],
    props: {
      name: 'Which icon to draw. The [icons page](/guides/icons) shows them all.',
      variant: 'Lines only, lines over a light fill, or filled in.',
      color: 'The name of a color of the theme.',
      crossedOut: 'Draws a line through it, such as for muted or offline.',
    },
  },
  Group: {
    notes: [
      'Groups can hold other groups. The corners follow the outermost one.',
      'Components of this library take their corners from the group. For a component of your own, read them with `usePlaceStyle`.',
      'A child that renders nothing still counts as a part. Leave it out of the group with a condition.',
    ],
    related: ['usePlaceStyle', 'ListItem', 'Card', 'Button'],
    props: {
      direction: 'Whether the parts are below each other or side by side.',
    },
  },
  Notice: {
    notes: [
      'The tone `bad` has the role `alert`. The others have the role `status`.',
      'It has no close button and stays until you remove it. For a message that goes away, use `useToast`.',
    ],
    related: ['useToast', 'Hint', 'OfflineBar'],
    props: {
      children: 'The message, as one text.',
      tone: 'The colors: `good` for success, `warn` for a warning, `bad` for an error, `note` for information.',
    },
  },
  Pressable: {
    notes: [
      'It has no look of its own apart from hover and focus. Add a pressed style with a style function.',
      'On the web, the hover style and the ring follow the corners in your `style`.',
      'On an iPad with a pointer it gets the hover effect of the system.',
      'Set a `role`, such as `button`, so that screen readers say what it is.',
    ],
    related: ['Button', 'IconButton', 'ListItem'],
  },
  TextInput: {
    notes: [
      'It comes without any style. `TextField` has a label, a hint and an error message.',
      'An Apple TV would draw a white pill over a focused input. Here it shows your style there too, and a press opens the keyboard.',
      'The keyboard of an Apple TV has no key for a new line.',
    ],
    related: ['TextField', 'useInputRing', 'RichTextField'],
    props: {
      ref: 'The input. On an Apple TV its `focus` moves the remote there and leaves the keyboard closed.',
    },
  },
  ScrollView: {
    notes: [
      'With `automaticallyAdjustKeyboardInsets` the focused field stays above the keyboard on Android as well. React Native does this on iOS only.',
      'On phones the page stands still while someone drags a slider or signs in a `SignatureField` inside it.',
      'On a Mac it scrolls the right way in Arabic. For a `FlatList`, use `useScrollDirection`.',
      "On the web it is React Native's `ScrollView` without changes.",
    ],
    related: ['useScrollDirection', 'KeyboardBar', 'Slider'],
  },
  Overlay: {
    notes: [
      'It draws no background behind the content, so give your view a color and corners.',
      'On the web, the focus goes back to the button that opened it.',
      'It moves up when the keyboard opens.',
      'Set `open` to false in `onClose`. It does not close by itself.',
    ],
    related: ['Dialog', 'Sheet', 'SideMenu'],
    props: {
      children: 'What lies on top of the dimmed page.',
      placement: 'The edge it sits at, or the center. The start is the left side in English.',
    },
  },
  LeftToRight: {
    notes: [
      'The keypads, floor plans, gauges and media players of this library already do this.',
      'Icons inside do not flip either.',
    ],
    related: ['EverykitProvider', 'verbatim', 'isolate'],
  },
  FocusArea: {
    notes: [
      'The remote of an Apple TV looks straight ahead and misses buttons that sit higher or lower. Put one area around each column of the page.',
      'Android TV finds the next button by itself, so there it is a plain `View`.',
    ],
    related: ['FirstFocus', 'Pressable', 'isAppleTv'],
    props: {
      ref: 'The native view.',
    },
  },
  FirstFocus: {
    notes: [
      'It works on Android TV and Apple TV. Elsewhere it changes nothing.',
      'The focus goes to the first selected radio button inside, or to a component of your own that calls `useFirstFocus`.',
      'Only what is there from the start counts. Options that load later do not take the focus.',
      'Dialogs, sheets and menus of this library already have one.',
    ],
    related: ['useFirstFocus', 'FocusArea', 'Overlay'],
    props: {
      children: 'The panel that opens.',
    },
  },
};

export { details };
