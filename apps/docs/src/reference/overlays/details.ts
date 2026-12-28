import { type Details } from '@/catalog';

const details: Readonly<Record<string, Details>> = {
  Dialog: {
    notes: [
      'Long content scrolls while the title and the buttons stay in view.',
      'It has no close button of its own. Put at least one button in `actions`.',
      'For a plain yes or no question, `useConfirm` needs less code.',
      'On the web, the focus goes back to the button that opened it.',
    ],
    related: ['useConfirm', 'Sheet', 'Overlay'],
    props: {
      children: 'The message. A text gets the style of a paragraph, anything else shows as it is.',
      title: 'The heading, which is also read aloud when it opens.',
    },
  },
  Sheet: {
    notes: [
      'It opens in the middle once the window is at least 640 points wide and 480 high.',
      'It closes with its close button, the back button, escape or a press beside it. It cannot be dragged down.',
      'For a `FlatList` inside, set `scrolls` to false.',
      'Toasts show at the top while it is open.',
    ],
    related: ['FilterSheet', 'Dialog', 'useActionSheet'],
    props: {
      children: 'The content between the title and the footer.',
      title: 'The heading, which is also read aloud when it opens.',
    },
  },
  useToast: {
    notes: [
      'A toast stays for 4 seconds, or 8 seconds with an action.',
      'There is one at a time. A new toast replaces the one before.',
      'Screen readers read the message without moving the focus.',
      'It needs an `EverykitProvider` above it and throws an error without one.',
    ],
    related: ['Notice', 'useConfirm', 'UndoHistory'],
  },
  useConfirm: {
    notes: [
      'The answer is `false` for the cancel button, the back button, escape and a press beside the dialog.',
      'A second question takes the place of an open one, which then gets `false`.',
      'The text of the cancel button comes from `cancel` in the labels of the provider.',
    ],
    related: ['Dialog', 'AskButton', 'TypeToConfirm', 'useActionSheet'],
  },
  useActionSheet: {
    notes: [
      'The answer is `undefined` when someone cancels or presses beside the sheet.',
      'The title is not visible. Screen readers read it when the sheet opens.',
      'It opens at the bottom on phones, and in the middle on tablets and desktops.',
    ],
    related: ['useConfirm', 'Menu', 'Sheet'],
  },
  ContextMenu: {
    notes: [
      'It opens after 0.4 seconds of holding.',
      'Nothing on the screen tells people about it. Offer the same actions in a visible place too, such as a `Menu`.',
      'The content stays bright in its place while the rest of the page dims.',
      'Do not put buttons inside, as the whole content is one button.',
    ],
    related: ['Menu', 'SwipeRow', 'useActionSheet'],
    props: {
      items: 'The rows, as in `Menu`.',
      children: 'What people press and hold, such as a photo.',
    },
  },
  Hint: {
    notes: [
      'It opens on a press and not on hover, so it works the same with a finger.',
      'A press beside it, escape or the back button closes it.',
      'Keep it short, and do not hide anything that people have to know.',
    ],
    related: ['Notice', 'Tour', 'FoldOut'],
    props: {
      text: 'The explanation, as plain text.',
    },
  },
  FilterSheet: {
    notes: [
      'It does not count anything. Work out the results while the filters change and pass the number in `submitLabel`.',
      'Screen readers read the submit button again when its text changes.',
      '"Clear all" leaves the sheet open.',
    ],
    related: ['FilterSection', 'Chips', 'RangeSlider', 'WishFilter'],
    props: {
      onSubmit: 'Runs when the first button is pressed. Close the sheet here.',
      onClear: 'Runs for "Clear all". Set your filters back here.',
      children: 'The filters.',
    },
  },
  FilterSection: {
    notes: [
      'Screen readers skip the title, as the control inside has a label of its own.',
      'A `Slider` or a `RangeSlider` shows its label already, so it goes into the sheet without a section.',
    ],
    related: ['FilterSheet', 'Chips', 'Segments'],
    props: {
      children: 'One control, such as `Chips` or `Segments`.',
      title: 'The small heading above the control.',
    },
  },
  CommandSearch: {
    notes: [
      'It finds words by their first letters and ignores accents, so "ex mo" finds "Export this month".',
      'The arrow keys move through the list, enter runs the chosen command and escape closes it.',
      'The `keys` are only shown. Your app has to listen for the shortcuts, also for the one that opens the search.',
      'Give every command a different label.',
    ],
    related: ['SearchField', 'Menu', 'SearchHeader'],
    props: {
      commands: 'What can be found, in the order in which it shows before anyone types.',
      placeholder: 'Shows in the empty field. Screen readers use it as the name of the search.',
    },
  },
  SelectionToolbar: {
    notes: [
      'It does not find or change the selected text. Your editor does both, and decides where the toolbar goes.',
      'On the web, a press on it keeps the text selected.',
      'If you do not have an editor yet, use `RichTextField` with a `FormatBar`.',
    ],
    related: ['RichTextField', 'FormatBar', 'Toolbar'],
    props: {
      label: 'Names the toolbar for screen readers.',
      tools: 'The buttons, each with an icon and a label.',
      onChange: 'Gets all styles that are on now.',
    },
  },
  Tour: {
    notes: [
      'Put a `ref` on each part it points at. That part has to be on the screen, as the tour does not scroll.',
      'Escape, the back button and a press beside the bubble end the tour.',
      'It does not remember who has seen it. Store that in your app.',
    ],
    related: ['WelcomeSlides', 'WhatIsNew', 'Hint'],
    props: {
      steps: 'The parts to point at, each with a title and a text.',
    },
  },
  WhatIsNew: {
    notes: [
      'It does not know which version someone saw last. Store the version and open it once after an update.',
      'The button closes it before `onAction` runs.',
    ],
    related: ['ChangeLog', 'Tour', 'UpdateNeeded'],
    props: {
      version: 'Shows at the top, such as "4.2".',
      title: 'The main news in a few words.',
      message: 'One or two sentences about the main news.',
      changes: 'Smaller changes, one line each with an icon.',
      onAction: 'Runs when the button at the bottom is pressed.',
    },
  },
  useUnsavedChanges: {
    notes: [
      'The function resolves with `true` right away when nothing has changed.',
      'On the web, the browser also asks before the tab is closed or reloaded. It uses its own words for that.',
      'It does not know your router, so it cannot stop a swipe back on an iPhone. Use `usePreventRemove` from React Navigation for that.',
    ],
    related: ['useConfirm', 'Conflict', 'TextField'],
  },
};

export { details };
