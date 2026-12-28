import { type Details } from '@/catalog';

const details: Readonly<Record<string, Details>> = {
  Header: {
    notes: [
      'It leaves room for the status bar and the notch.',
      'Both sides are equally wide, so the title stays in the middle of the screen. In a narrow bar with many buttons it moves to make room.',
      'If the page scrolls under a large title, use `ScrollHeader`.',
    ],
    related: ['ScrollHeader', 'LargeHeader', 'SelectionHeader'],
    props: {
      onBack: 'Runs when the back button is pressed. Without it there is no back button.',
      actions: 'Icon buttons at the end of the bar.',
    },
  },
  LargeHeader: {
    notes: [
      'It leaves room for the status bar.',
      'It scrolls away with the page. For a bar that stays, use `ScrollHeader`.',
    ],
    related: ['ScrollHeader', 'Header', 'Segments'],
    props: {
      title: 'The name of the page. It gets smaller in a narrow space.',
    },
  },
  ScrollHeader: {
    notes: [
      'It needs three things: `useHeaderScroll` in the screen, a `ScrollTitle` first in the list and `scroll.listProps` on the list.',
      'The title shows in the bar only after the large one has gone up behind it.',
    ],
    related: ['useHeaderScroll', 'ScrollTitle', 'Header'],
    props: {
      title: 'The same text as in the `ScrollTitle`.',
      onBack: 'Runs when the back button is pressed. Without it there is no back button.',
      actions: 'Icon buttons at the end of the bar.',
    },
  },
  ScrollTitle: {
    notes: [
      'In a `FlatList` it goes into `ListHeaderComponent`.',
      'It measures its own height, so a title that wraps works too.',
    ],
    related: ['ScrollHeader', 'useHeaderScroll', 'LargeHeader'],
    props: {
      children: 'The title of the page.',
    },
  },
  useHeaderScroll: {
    notes: [
      'Spread `listProps` on a `ScrollView`, a `FlatList` or a `SectionList`.',
      '`listProps` contains `onScroll`. If you need your own, call the one from `listProps` in it.',
      'You can use `isRaised` and `isTitleGone` for a header of your own.',
    ],
    related: ['ScrollHeader', 'ScrollTitle', 'Header'],
  },
  SearchHeader: {
    notes: [
      'It does not search. Filter your data with `value` and `scope`.',
      'The button that clears the field keeps the keyboard open.',
      'It leaves room for the status bar.',
    ],
    related: ['SearchField', 'Chips', 'CommandSearch'],
    props: {
      value: 'The text in the field.',
      onChange: 'Gets the new text on every key, and an empty text from the clear button.',
      onBack: 'Runs when the arrow in front of the field is pressed.',
      scopes: 'Where people can search. Each one shows as a chip, with an icon if you like.',
      scope: 'The chosen chip.',
      onScopeChange: 'Gets the chip that was pressed.',
    },
  },
  SelectionHeader: {
    notes: [
      'A button for selecting everything is always there, before your own actions.',
      'Screen readers read the new number when the selection changes.',
    ],
    related: ['Checkbox', 'Header', 'Toolbar'],
    props: {
      count: 'How many items are selected. With 0 it shows the title.',
      onClear: 'Runs when the close button is pressed. Empty the selection here.',
      onSelectAll: 'Runs when the button for selecting everything is pressed.',
      actions: 'What can be done with the selected items, as icon buttons.',
    },
  },
  ProfileHeader: {
    notes: [
      'The cover is 132 points high. Let your picture fill it, as the avatar overlaps its lower edge.',
      'The numbers stand below each other when the header is too narrow for one row.',
    ],
    related: ['Avatar', 'Group', 'AccountSwitcher'],
    props: {
      name: 'The name below the cover. The initials come from it too.',
      about: 'A sentence or two below the name.',
      counts: 'Numbers with a label, such as followers. Each one is a button.',
    },
  },
  TabBar: {
    notes: [
      'It does not change the page. Connect `value` and `onChange` to your router.',
      'When there is too little room for the words, only the icons show. Screen readers still read the labels.',
      'It leaves room for the home indicator at the bottom of an iPhone.',
      'With a keyboard, the arrow keys move between the tabs and open them.',
    ],
    related: ['Tabs', 'SideMenu', 'Segments'],
    props: {
      label: 'Names the bar for screen readers.',
      options: 'The tabs, each with an icon and a label. `badge` shows a number on the icon.',
      value: 'The open tab.',
      onChange: 'Gets the tab that was pressed.',
    },
  },
  Tabs: {
    notes: [
      'The row of tabs scrolls sideways when it is too long.',
      'Only pass the content of the open tab. Whatever was typed in another tab is lost unless you keep it in a state.',
      'For the main pages of an app, use `TabBar`.',
    ],
    related: ['TabBar', 'Segments', 'FoldOut'],
    props: {
      label: 'Names the row of tabs for screen readers.',
      options: 'The tabs.',
      value: 'The open tab.',
      onChange: 'Gets the tab that was pressed.',
    },
  },
  SideMenu: {
    notes: [
      'A press beside the menu, the back button and escape close it.',
      'It is at most 320 points wide and always leaves a part of the page visible.',
      'In languages that are written from right to left it comes from the right.',
    ],
    related: ['TabBar', 'Header', 'AccountSwitcher'],
    props: {
      label: 'Names the menu for screen readers.',
      options: 'The pages, each with an icon and a label. `badge` shows a number at the end.',
      value: 'The page that is open now.',
    },
  },
  Breadcrumb: {
    notes: [
      'A long path wraps to the next line.',
      'The last part is the current page. Pressing it calls `onPress` too.',
    ],
    related: ['Header', 'Tabs', 'SideMenu'],
    props: {
      onPress: 'Gets the position of the pressed part in `path`, counted from zero.',
    },
  },
  Pager: {
    notes: [
      'A press on the number in the middle opens a menu with all pages.',
      'For a list that loads more while you scroll, you do not need it.',
    ],
    related: ['PageDots', 'Steps', 'Group'],
    props: {
      count: 'How many pages there are.',
      onChange: 'Gets the number of the new page.',
    },
  },
  PageDots: {
    notes: [
      'The dots cannot be pressed. They only show the position.',
      'Screen readers read them as one picture, such as "Page 2 of 3".',
    ],
    related: ['WelcomeSlides', 'Pager', 'Steps'],
    props: {
      count: 'How many dots there are.',
    },
  },
  Steps: {
    notes: [
      'It only shows the progress. The buttons for going on and back are yours.',
      'The line below the bars names the step, such as "Step 2 of 4, delivery".',
    ],
    related: ['ProgressBar', 'PageDots', 'Pager'],
    props: {
      count: 'How many steps there are.',
    },
  },
  WelcomeSlides: {
    notes: [
      'People can swipe between the slides or use the buttons.',
      'The first slide has a skip button. After that it becomes a back button.',
      'It does not remember that someone has seen it. Store that in `onDone` and `onSkip`.',
    ],
    related: ['PageDots', 'Tour', 'WhatIsNew'],
    props: {
      slides: 'The slides, each with a picture, a title and a text.',
      onDone: 'Runs when the button on the last slide is pressed.',
      onSkip: 'Runs when the skip button on the first slide is pressed.',
    },
  },
  IndexedList: {
    notes: [
      'It sorts the data itself, by the rules of the current language.',
      'Names that do not start with a letter go under "#".',
      'It scrolls on its own. Give it a parent with a height, and do not put it into a `ScrollView`.',
    ],
    related: ['ListItem', 'SearchField', 'Group'],
    props: {
      data: 'The items, in any order.',
      keyOf: 'Returns a different key for each item, such as its id.',
    },
  },
  AccountSwitcher: {
    notes: [
      'It fits into a `Sheet` or at the top of a `SideMenu`.',
      'An account without a `source` shows its initials.',
    ],
    related: ['SideMenu', 'Sheet', 'Avatar'],
    props: {
      label: 'Names the list for screen readers.',
      accounts: 'The accounts, each with a name and a line of detail.',
      value: 'The account in use.',
      onChange: 'Gets the account that was pressed.',
      onAdd: 'Runs when the last row, "Add an account", is pressed.',
    },
  },
  KeyboardBar: {
    notes: [
      'It does not follow the keyboard by itself. Put it at the bottom of a `KeyboardAvoidingView`.',
      'Set `index` in the `onFocus` of each field, and move the focus in `onChange`.',
    ],
    related: ['TextField', 'FormatBar', 'Toolbar'],
    props: {
      onDone: 'Runs when "Done" is pressed. Close the keyboard here.',
    },
  },
};

export { details };
