import { type Details } from '@/catalog';

const details: Readonly<Record<string, Details>> = {
  Button: {
    notes: [
      'The text wraps instead of being cut when someone uses large letters.',
      'A small button is 40 points high. On phones, touches count up to 4 points above and below it.',
      'On the web, enter and the space bar press it.',
      'It gets as wide as its parent stretches it. In a row, add `equal` to the `Group` for buttons of the same width.',
    ],
    related: ['IconButton', 'Group', 'ProgressButton', 'SplitButton'],
    props: {
      children: 'The text on the button.',
      variant:
        'How much it stands out. `plain` is underlined text without a background, `danger` is for deleting.',
      size: 'The least height: 40, 52 or 62 points.',
    },
  },
  IconButton: {
    notes: [
      'The label is not visible anywhere. Use a `Button` when the icon alone could be misread.',
      'On the web, enter and the space bar press it.',
    ],
    related: ['Button', 'Toolbar', 'Icon'],
    props: {
      variant: 'The colors, the same as those of `Button`.',
      size: 'The least width and height: 40, 52 or 62 points.',
      iconVariant: 'How the icon is drawn, such as `solid` while something is switched on.',
      mark: 'A small sign in the corner of the icon.',
    },
  },
  Link: {
    notes: [
      'In a browser it is a real link, so people can open it in a new tab or copy its address.',
      'On phones it opens the address with `Linking` from React Native, unless you pass `onPress`.',
      'With `onPress` the browser stays on the page. Keep the `href` anyway for a new tab.',
    ],
    related: ['Text', 'Button', 'LinkPreview'],
    props: {
      children: 'The words of the link. Say where it leads, not "here".',
      href: 'The address, such as `https://example.com` or `mailto:help@example.com`.',
    },
  },
  Menu: {
    notes: [
      'Spread `trigger` on the button. It opens the menu and tells screen readers whether it is open.',
      'The arrow keys, home and end move through the rows. The right arrow opens a submenu and the left arrow leaves it.',
      'It opens below the button, or above it when there is more room.',
      'Submenus go one level deep.',
    ],
    related: ['ContextMenu', 'SplitButton', 'useActionSheet', 'Toolbar'],
    props: {
      items: 'The rows. One with `items` of its own opens a submenu.',
      children: 'Gets the props for the button and returns it.',
    },
  },
  SplitButton: {
    notes: [
      'The menu holds the other ways only. The usual one stays on the button.',
      'While it is `busy`, the arrow is off too.',
    ],
    related: ['Button', 'Menu'],
    props: {
      children: 'The text on the button.',
      options: 'The rows of the menu, as in `Menu`.',
      size: 'The size of both halves.',
      variant: 'The colors of both halves, the same as those of `Button`.',
    },
  },
  FloatingButton: {
    notes: [
      'It sits in the corner of the nearest view, so put it next to the list and not inside it.',
      'Leave about 100 points of space at the end of the list, so that the last row is not covered.',
      'It keeps clear of the home indicator and the navigation bar of the phone.',
    ],
    related: ['Button', 'TabBar', 'ScrollView'],
    props: {
      children: 'The text next to the icon.',
    },
  },
  Toolbar: {
    notes: [
      'It measures its own width, so buttons move into the menu when the window gets smaller.',
      'In the menu each button shows its label next to the icon.',
    ],
    related: ['IconButton', 'Menu', 'SelectionToolbar', 'FormatBar'],
    props: {
      label: 'Names the toolbar for screen readers.',
    },
  },
  ProgressButton: {
    notes: [
      'It does not run anything itself. Your app counts the progress and changes the text and the icon.',
      'At the end it can still be pressed, such as to open the file.',
    ],
    related: ['Button', 'ProgressBar', 'BackgroundJob'],
    props: {
      children: 'What is going on, such as "Downloading".',
      onPress: 'Starts, pauses or continues the job, depending on where it is.',
    },
  },
  HoldButton: {
    notes: [
      'The enter key and the space bar can be held as well.',
      'A screen reader cannot hold a button. There it asks for a second press, and stops waiting for it after 5 seconds.',
      'Letting go early starts over from zero.',
    ],
    related: ['AskButton', 'TypeToConfirm', 'useConfirm'],
    props: {
      children: 'What happens, such as "Hold to delete".',
      tone: 'The color of the button and of what fills it.',
      onHold: 'Runs once it has been held long enough.',
    },
  },
  AskButton: {
    notes: [
      'The question takes the place of the button, so what is below moves down.',
      'The focus goes to the button that keeps things as they are, and back to the first button after an answer.',
    ],
    related: ['HoldButton', 'useConfirm', 'TypeToConfirm'],
    props: {
      children: 'The text on the button before it asks.',
      question: 'Shows above the two answers.',
      danger: 'Makes the button that says yes red.',
      onConfirm: 'Runs on yes.',
      variant: 'The colors of the button before it asks, the same as those of `Button`.',
    },
  },
  BuyButton: {
    notes: [
      'It multiplies the price by the quantity and writes the total the way the locale does.',
      'Screen readers hear the action and the total together.',
      'The counter starts at 1. To let people go back to none, use `AddStepper`.',
    ],
    related: ['AddStepper', 'Product', 'Receipt'],
    props: {
      quantity: 'How many. The button shows the price for all of them.',
      max: 'The highest number the counter goes to.',
    },
  },
  AddStepper: {
    notes: [
      'At 0 it is a button that says "Add". Going back down to 0 brings that button back.',
      'The words come from `add` and `addItem` in the labels of the provider.',
    ],
    related: ['Stepper', 'BuyButton', 'Product'],
    props: {
      value: 'How many are in the cart.',
      max: 'The highest number it goes to.',
    },
  },
  FollowButton: {
    notes: [
      'A press on "Following" or "Asked" goes back to not following right away. Ask first with `useConfirm` if that is too fast.',
      'Screen readers hear the name along with the action, such as "Follow Ines Varga".',
    ],
    related: ['Avatar', 'ContactCard', 'ListItem'],
    props: {
      name: 'Who it is about. Only screen readers read it.',
      value: '`asked` means that the other person has not answered the request yet.',
      notify: 'Whether the bell is on.',
    },
  },
  Reactions: {
    notes: [
      'Everyone has one reaction. Choosing another one replaces it.',
      'A reaction with a count of 0 shows only its icon.',
      'The row wraps when the reactions do not fit.',
    ],
    related: ['Message', 'CommentThread', 'Rating'],
    props: {
      label: 'Names the row for screen readers.',
      options: 'The reactions to choose from. Each one needs an icon.',
      value: 'Your own reaction, or `undefined`.',
    },
  },
  SignIn: {
    notes: [
      'It has only the buttons. The sign-in itself is up to your app.',
      'The icons come from this library, which has no logos of companies. Check the brand rules of a provider before you use its name on a button.',
    ],
    related: ['PasswordField', 'PhoneField', 'CodeField'],
    props: {
      onPick: 'Gets the method that was pressed.',
    },
  },
};

export { details };
