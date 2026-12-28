import { type Details } from '@/catalog';

const SECOND_ACTION: string = 'A second, quieter button below the main one.';

const details: Readonly<Record<string, Details>> = {
  Empty: {
    notes: [
      'Say what will be here and put the first step on the button.',
      'With `art`, the icon does not show.',
    ],
    related: ['NothingFound', 'ErrorView', 'Placeholder'],
    props: {
      icon: 'An [icon](/guides/icons) in a colored tile above the title.',
      title: 'What is missing, in a few words.',
      text: 'What will be here, or how to start.',
      action: 'The button below the text.',
    },
  },
  NothingFound: {
    notes: [
      'The title is "Nothing for" and the query, in the current language.',
      'Screen readers announce it when it takes the place of the results.',
      'It does not look for suggestions itself. Pass words that do have results.',
    ],
    related: ['SearchField', 'Empty', 'RecentSearches'],
    props: {
      query: 'What people searched for.',
      onPick: 'Gets the suggestion that was pressed. Put it in the search field.',
    },
  },
  ErrorView: {
    notes: [
      'Screen readers read it out at once, as it has the alert role.',
      'The code can be selected, so people can copy it without the button too.',
      'Copying is up to the app. Use `expo-clipboard` or another package in `onCopyCode`.',
    ],
    related: ['LoadFailed', 'OfflineBar', 'MessagePage'],
    props: {
      title: 'What did not work, in words people use.',
      text: 'What they can do about it.',
      onRetry: 'Runs when "Try again" is pressed.',
    },
  },
  LoadFailed: {
    notes: [
      'Put it in the same `Group` as the rows that did load, and it takes their shape.',
      'Screen readers read it out at once.',
    ],
    related: ['ErrorView', 'Placeholder', 'Freshness'],
    props: { onRetry: 'Runs when "Load again" is pressed.' },
  },
  Placeholder: {
    notes: [
      'The rows do not move or blink.',
      'Screen readers hear "Loading" once for all rows.',
      'Use about as many rows as the list will have, so the page does not jump.',
    ],
    related: ['ListItem', 'LoadFailed', 'ProgressBar'],
  },
  OfflineBar: {
    notes: [
      'It does not watch the connection. Show it when a package such as `@react-native-community/netinfo` reports none.',
      'Screen readers announce it when it appears.',
    ],
    related: ['Outbox', 'Freshness', 'ErrorView'],
    props: { onRetry: 'Runs when "Retry" is pressed.' },
  },
  Freshness: {
    notes: [
      'With `onRefresh` it is yellow with a clock. Without it, it is green with a check mark.',
      'The text is yours, so update it yourself as time passes.',
    ],
    related: ['OfflineBar', 'LoadFailed'],
  },
  ListEnd: {
    notes: ['Scrolling is up to the app. Call `scrollToOffset` of your list in `onBackToTop`.'],
    related: ['Empty', 'IndexedList'],
    props: {
      title: 'Says that there is no more.',
      text: 'A line below, such as where older items are.',
      onBackToTop: 'Shows a button below the text.',
    },
  },
  SuccessPage: {
    notes: [
      'Screen readers announce the title when the page appears.',
      'The small buttons show only an icon. Their `label` is read aloud.',
    ],
    related: ['MessagePage', 'Receipt', 'PaymentFailed'],
    props: {
      title: 'What worked, in two or three words, as it is very large.',
      action: 'The main button. Its icon does not show here.',
    },
  },
  MessagePage: {
    notes: [
      'It takes the height of its content and does not scroll. Put it in a scroll view if the text is long.',
      '`LimitReached`, `TrialNotice`, `UpdateNeeded` and others are built with it.',
    ],
    related: ['Empty', 'ErrorView', 'SuccessPage'],
    props: {
      text: 'A paragraph below the title.',
      action: 'The main button.',
      isActionDisabled: 'Grays out the main button. The second one still works.',
      title: 'The message in one line.',
    },
  },
  PaymentFailed: {
    notes: [
      'The button is off until a way to pay is chosen.',
      'Screen readers read the reason out at once.',
      'Banks often do not say why they refuse a card. Write only what you know.',
    ],
    related: ['RadioGroup', 'CardField', 'SuccessPage'],
    props: {
      title: 'What went wrong, in a few words.',
      action: 'The button below the choices. Its icon does not show here.',
      options: 'The ways to pay, from top to bottom.',
      label: 'Names the choices for screen readers. It is not visible.',
      value: 'The way to pay that is chosen.',
      onChange: 'Gets the `value` of the choice that was pressed.',
    },
  },
  PermissionPrompt: {
    notes: [
      'It does not ask the system. Do that in `onAnswer` when the answer is true.',
      'After "Not now" the system has not asked yet, so you can show it again another day.',
    ],
    related: ['PermissionBlocked', 'PlacePrompt', 'Consent'],
    props: { title: 'What people get when they allow it.' },
  },
  PermissionBlocked: {
    notes: [
      "React Native's `Linking.openSettings` opens the settings of your app on Android and iOS.",
      'The names in the settings differ between Android and iOS, so pass other steps for each.',
      'Check the permission again when people come back to the app.',
    ],
    related: ['PermissionPrompt', 'PlacePrompt'],
    props: {
      icon: 'Stands for the permission, such as `camera`. It is drawn crossed out.',
      text: 'What does not work without it.',
      onOpenSettings: 'Runs when "Open settings" is pressed.',
    },
  },
  PlacePrompt: {
    notes: [
      'The button for the typed place is off until there are two letters.',
      'The return key of the keyboard does the same as that button.',
      'It does not look up the place. Send the text to your own search or a geocoder.',
    ],
    related: ['PermissionPrompt', 'AddressField', 'PlaceCard'],
    props: {
      onChange: 'Gets the text while people type.',
      onSubmit: 'Runs when people want to use the place they typed.',
    },
  },
  SessionEnded: {
    notes: [
      'Without a `photo`, the initials of the name show.',
      'Save drafts before you sign somebody out, and say so in `kept`.',
    ],
    related: ['SignIn', 'AccountSwitcher', 'DeviceList'],
    props: {
      name: 'The person who was signed in. The main button has the name on it.',
      photo: 'An image source for the avatar.',
      onSignIn: 'Runs when they want to go on with the same account.',
      onSwitch: 'Runs when "Someone else" is pressed.',
    },
  },
  DeviceList: {
    notes: [
      'The current device has no button, so nobody signs out by accident.',
      'Screen readers hear the name of the device on each button.',
    ],
    related: ['SessionEnded', 'useConfirm', 'AccountSwitcher'],
    props: {
      others: 'The other devices. Without any, the button to sign out everywhere is gone too.',
      onSignOut: 'Gets the id of the device to sign out.',
      onSignOutOthers: 'Signs out all devices but this one.',
    },
  },
  DataChoices: {
    notes: [
      'Nothing is saved until "Save my choice" is pressed. The switches only change `value`.',
      'Required parts are on and cannot be switched off.',
    ],
    related: ['Consent', 'Switch', 'PermissionGrid'],
    props: {
      text: 'Says what the choice is about.',
      parts: 'The uses of data. Give each a `detail` that says what it is for.',
      onChange: 'Gets the optional parts that are on.',
      onSave: 'Runs when "Save my choice" is pressed.',
    },
  },
  TypeToConfirm: {
    notes: [
      'Capitals and spaces around the word do not matter.',
      'Autocorrect and autofill are off in the field.',
      'Use it for the few things that cannot be undone. `useConfirm` is enough for the rest.',
    ],
    related: ['useConfirm', 'HoldButton', 'AskButton'],
    props: {
      title: 'What is about to happen.',
      text: 'A line below the title.',
      consequences: 'What is lost, with a cross, and what stays, with a check mark.',
      action: 'The text on the red button.',
      onConfirm: 'Runs when the button is pressed after the right word.',
    },
  },
  StorageFull: {
    notes: [
      'The button shows how much space the chosen items free up.',
      'It deletes nothing itself. Do that in `onFree`, then pass the new sizes.',
    ],
    related: ['StorageBar', 'LimitReached'],
    props: {
      title: 'Says that there is no room left.',
      free: 'The space that is left, in the same unit as the sizes.',
      onChange: 'Gets the items that are chosen after the press.',
      onFree: 'Runs when people want to delete the chosen items.',
    },
  },
  Outbox: {
    notes: [
      'When `items` is empty, it says that nothing is waiting.',
      'It does not store or send anything. Keep the queue in your app and take out what was sent.',
    ],
    related: ['OfflineBar', 'BackgroundJob', 'Conflict'],
    props: {
      items: 'What waits, from top to bottom.',
      onRemove: 'Gets the id of the item that should not be sent after all.',
    },
  },
  BackgroundJob: {
    notes: [
      'The percentage is rounded down, so it says 100% only when everything is done.',
      'It shows progress only. To go on while the app is closed, you need a background task.',
    ],
    related: ['ProgressBar', 'ProgressButton', 'Outbox'],
    props: {
      done: 'How much is finished, in the same unit as `total`.',
      total: 'How much there is to do, such as the number of files.',
      paused: 'Whether the button says "Resume" in place of "Pause".',
      onCancel: 'Runs when "Cancel" is pressed.',
    },
  },
  Conflict: {
    notes: [
      'Facts that differ are marked in both versions, so give them the same terms.',
      'The version of the person using the app is chosen at first.',
    ],
    related: ['Outbox', 'UndoHistory'],
    props: {
      mine: 'The version made on this device.',
      other: 'The version it clashes with.',
      onKeep: 'Gets `mine` or `other` once the button is pressed.',
    },
  },
  UndoHistory: {
    notes: [
      'Steps that were undone stay in the list, struck through, until your app removes them.',
      'After a new change, drop the undone steps and put the new one at the top.',
    ],
    related: ['ChangeLog', 'useToast', 'Timeline'],
    props: { onChange: 'Gets the id of the step to go to, from a row, "Undo" or "Redo".' },
  },
  LimitReached: {
    notes: ['It draws one tile for each free item and one with a lock after them.'],
    related: ['TrialNotice', 'PlanCard', 'PlanCompare'],
    props: {
      title: 'Says what the limit is.',
      text: 'What people get when they pay.',
      action: 'The main button, such as the way to the plans.',
    },
  },
  TrialNotice: {
    notes: [
      'There is one bar for each day of the trial, and the days that are left are darker.',
      'Screen readers hear which day of the trial it is.',
    ],
    related: ['LimitReached', 'PlanCard', 'Countdown'],
    props: {
      title: 'Says when the trial ends.',
      daysLeft: 'The days that are left, with today.',
      onEnd: 'Runs when people do not want to go on.',
      onKeep: 'Runs when people want to keep the plan.',
    },
  },
  TryAgainLater: {
    notes: [
      'It counts down on its own and turns the button on at zero.',
      'Take `until` from your server. The clock here is only for show and does not stop anybody.',
      'The time shows minutes and seconds, so a wait of two hours reads 120:00.',
    ],
    related: ['Countdown', 'CodeField', 'PinPad'],
    props: {
      title: 'Why people have to wait.',
      text: 'What they can do in the meantime.',
      onRetry: 'Runs when "Try again" is pressed after the wait.',
      secondAction: `${SECOND_ACTION} It works during the wait as well.`,
    },
  },
  RatePrompt: {
    notes: [
      'Four and five stars lead to the store, one to three open a text field.',
      'Apple and Google have rules on asking for reviews. Read them before you send only happy people to the store.',
      'Opening the store and sending the text are up to the app.',
    ],
    related: ['Rating', 'ScoreScale', 'MoodPicker'],
    props: {
      title: 'The question above the stars.',
      onNeverAsk: 'Runs when people do not want to be asked again. Remember that in your app.',
    },
  },
  UpdateNeeded: {
    notes: [
      'It does not compare versions. Show it when your server says that this one is too old.',
      'Open the page of your app in the store with `Linking.openURL`.',
    ],
    related: ['WhatIsNew', 'Maintenance', 'MessagePage'],
    props: {
      title: 'Why the update is needed.',
      text: 'What stops working without it.',
      onUpdate: 'Runs when "Update" is pressed.',
      secondAction: SECOND_ACTION,
    },
  },
  Maintenance: {
    notes: ['It does not refresh itself. Ask your server from time to time and move `current` on.'],
    related: ['Timeline', 'UpdateNeeded', 'ErrorView'],
    props: {
      title: 'When it will be over, if you know.',
      steps: 'The work from the first step to the last.',
      action: 'A button at the bottom, such as to get a message when it is done.',
    },
  },
};

export { details };
