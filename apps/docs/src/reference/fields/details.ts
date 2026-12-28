import { type Details } from '@/catalog';

const details: Readonly<Record<string, Details>> = {
  TextField: {
    notes: [
      'It checks nothing itself. Pass `error` when your own check fails, and screen readers announce it.',
      'Email addresses and URLs stay left to right in Arabic and Hebrew apps, as long as `keyboardType` says what they are.',
    ],
    related: ['PasswordField', 'SearchField', 'MoneyField'],
  },
  PasswordField: {
    notes: [
      'With `rules` or `strength`, password managers offer a new password. Without them they fill in the saved one.',
      '`passwordLevel` looks at the length and a few common passwords. Check new passwords on your server too.',
    ],
    related: ['passwordLevel', 'UsernameField', 'SignIn'],
  },
  Select: {
    notes: [
      'The search looks at the `label`, the `detail` and the `end` of each option.',
      'The list opens with the chosen option in view.',
    ],
    related: ['RadioGroup', 'Segments', 'Menu'],
    props: { placeholder: 'Shows until something is chosen.' },
  },
  SearchField: {
    notes: [
      'It does not search by itself. Filter your data or ask your server, then pass what you found as `results`.',
      'An empty `results` list shows "Nothing found". Leave `results` out while you wait for an answer.',
    ],
    related: ['TokenSearch', 'RecentSearches', 'SearchHeader', 'CommandSearch'],
    props: {
      label: 'Shows in the empty field, and names it for screen readers.',
      onPick: 'Gets the `value` of the result that was pressed.',
    },
  },
  PhoneField: {
    notes: [
      'A pasted number that starts with a plus also sets the country, if it is in `countries`.',
      'It does not check if a number exists or has the right length.',
    ],
    related: ['CodeField', 'AddressField', 'TextField'],
    props: {
      countries:
        'The countries to choose from, with their dial codes. The library has no list of its own.',
      value: 'The country and the number without its country code.',
      onChange: 'Gets the country and the number, whichever of them changed.',
    },
  },
  CodeField: {
    notes: [
      'The boxes are one input, so a code can be pasted as a whole.',
      'The digits run from left to right in Arabic and Hebrew apps too.',
    ],
    related: ['PinPad', 'PhoneField', 'TryAgainLater'],
    props: {
      length: 'How many digits the code has, 6 unless set.',
      autoFocus: 'Puts the cursor in the field when it appears.',
      value: 'The digits typed so far.',
    },
  },
  UsernameField: {
    notes: [
      'Your app asks the server and sets `status`. Wait until people pause before you ask.',
      'Capitals become lowercase, and anything but letters, digits, dots and underscores is dropped.',
    ],
    related: ['PasswordField', 'TextField', 'SignIn'],
  },
  TagsField: {
    notes: [
      'Enter, a comma or leaving the field adds the tag. Backspace in the empty field removes the last one.',
      'A tag that is already there is not added twice.',
    ],
    related: ['Chips', 'Tag', 'TokenSearch'],
    props: { value: 'The tags, in the order they were added.' },
  },
  AddressField: {
    notes: [
      'Countries without a layout of their own get the street, then the postcode and the town.',
      'What people typed stays when they change the country, also in fields that the new country does not show.',
      'Each field tells the phone what it is for, so a saved address can be filled in.',
    ],
    related: ['PhoneField', 'PlaceCard', 'Select'],
    props: {
      value:
        'The country and the parts of the address. Parts that are not filled in can be missing.',
      error: 'Shows below the fields in place of the hint.',
    },
  },
  MoneyField: {
    notes: [
      'The value is a string, so that "12." does not lose its dot while someone types. Use `Number` once they are done.',
      'A dot and a comma both work before the decimals, and pasted thousands marks are dropped.',
      'The number of decimals and the side of the currency sign follow the currency and the language of the app.',
    ],
    related: ['AmountPad', 'ExchangeField', 'TipPicker'],
  },
  AmountPad: {
    notes: [
      'Currencies without decimals, such as JPY, get a 000 key in place of the decimal sign.',
      'It takes up to seven digits before the decimals.',
    ],
    related: ['MoneyField', 'PinPad', 'BalanceHeader'],
    props: {
      label: 'Names the keys for screen readers. It is not visible.',
      error: 'Shows below the amount, in place of the hint.',
    },
  },
  CardField: {
    notes: [
      'The cursor moves on to the date once the number is right, and from there to the security code.',
      'It takes 16 digits, or 15 for American Express. Cards with other lengths do not fit.',
      'It does not check if the card has expired.',
    ],
    related: ['MoneyField', 'BuyButton', 'PaymentFailed'],
    props: {
      value: 'The number, the date and the security code, all without spaces or slashes.',
      onChange: 'Gets all three parts whenever one of them changes.',
    },
  },
  IbanField: {
    notes: [
      'It knows the length for every country in the IBAN registry, and says how many characters are missing.',
      'Matching check digits rule out most typing mistakes. They do not prove that the account exists.',
    ],
    related: ['isIban', 'CardField', 'MoneyField'],
    props: { onChange: 'Gets the number in capitals and without spaces.' },
  },
  ExchangeField: {
    notes: [
      'The rate comes from your app. Say in the `hint` how old it is.',
      'The side that people type in keeps its digits. Only the other one is rounded.',
    ],
    related: ['UnitField', 'MoneyField'],
    props: {
      onChange: 'Gets the amount in the first currency, or undefined when the field is empty.',
    },
  },
  UnitField: {
    notes: [
      'A converted amount has up to two decimals in the first unit and one in the second, so put the larger unit first.',
      'The fields go below each other when there is little room.',
    ],
    related: ['ExchangeField', 'Stepper', 'BodyMeasures'],
    props: {
      onChange: 'Gets the amount in the first unit, or undefined when the field is empty.',
      convert: 'Turns an amount in the first unit into the second.',
      convertBack: 'Turns an amount in the second unit into the first.',
    },
  },
  CouponField: {
    notes: [
      'It keeps the typed text itself. Your app only hears about it when someone applies the code.',
    ],
    related: ['BuyButton', 'Receipt', 'GiftCard'],
    props: {
      applied: 'The code that counts now. Leave it out to show the field.',
      onRemove: 'Runs when the applied code is taken out.',
      error: 'Shows below the field, such as when the code is not known.',
    },
  },
  PinPad: {
    notes: [
      'It does not ask for the fingerprint or the face itself. Do that in `onBiometrics`, for example with `expo-local-authentication`.',
      'The number keys of a keyboard do not work here. Use a `CodeField` when people should type.',
    ],
    related: ['CodeField', 'AmountPad', 'WatchKeypad'],
    props: {
      label: 'Shows above the keys while there is no error.',
      length: 'How many digits the PIN has, 4 unless set.',
      value: 'The digits entered so far.',
      onBiometrics: 'Runs when the button for the face or the fingerprint is pressed.',
    },
  },
  FileField: {
    notes: [
      'It opens no file picker and uploads nothing. Do both in your app, for example with `expo-document-picker`.',
      'It takes no files that are dropped onto it.',
    ],
    related: ['Composer', 'BackgroundJob', 'StorageFull'],
    props: {
      files:
        'The picked files. Update `progress` while they upload, and set `error` when one fails.',
      onRemove: 'Gets the file whose remove button was pressed.',
      error: 'Shows below the button, for a problem that is not about a single file.',
    },
  },
  CropField: {
    notes: [
      'It does not cut the photo. `cropArea` gives the pixels to keep, for example for `expo-image-manipulator`.',
      'Two fingers zoom up to four times, and so does the slider below.',
      'The arrow keys move the photo once it has the focus. Screen readers get an action for each direction.',
    ],
    related: ['cropArea', 'WHOLE_PHOTO', 'ScanFrame'],
    props: {
      label: 'Names the photo for screen readers. It is not visible.',
      value:
        'The middle of the part that stays and how far it is zoomed in. Start with `WHOLE_PHOTO`.',
    },
  },
  SignatureField: {
    notes: [
      'Drawing and typing replace each other. Switching between them clears what was there.',
      'On a TV it starts with the typed name, if `onTypedNameChange` is set.',
      'The value is a list of points, not a picture. Store the points or draw them as an SVG path.',
    ],
    related: ['Checkbox', 'HoldButton', 'FileField'],
    props: {
      typedName: 'The name that was typed in place of a drawn signature.',
      error: 'Shows below the paper, such as when nobody signed.',
    },
  },
  VoiceField: {
    notes: [
      'Words with `others` are marked. A press puts the next guess in place, and more presses go around.',
      'Only the last 90 levels are drawn, so you can keep adding to the list.',
    ],
    related: ['VoiceNote', 'Composer', 'TextField'],
    props: {
      isListening: 'Whether the microphone is on.',
      onListeningChange: 'Runs when the button is pressed. Start or stop the recording here.',
      placeholder: 'Shows until something is heard.',
    },
  },
  Composer: {
    notes: [
      'It grows up to six lines, then the text scrolls.',
      'The send button stays off until there is some text or an attachment.',
      'Enter starts a new line. Only the button sends.',
    ],
    related: ['Chat', 'Message', 'MentionField'],
    props: {
      onSend: 'Runs when the send button is pressed. Clear `value` and `attachments` here.',
      attachments: 'What goes along with the message. They show above the text.',
      onRemoveAttachment: 'Gets the attachment that was pressed.',
      onAddPhoto: 'Shows a button that adds a photo.',
    },
  },
  MentionField: {
    notes: [
      'It shows up to four people, and finds them by the start of any of their names.',
      'The value is plain text. Look for the names in it when you need to know who was mentioned.',
    ],
    related: ['Composer', 'CommentThread', 'Avatar'],
    props: {
      people: 'Everyone who can be mentioned.',
      lines: 'How many lines it is high at first, 2 unless set. It grows with the text.',
    },
  },
  TokenSearch: {
    notes: [
      'Backspace in the empty field removes the last token.',
      'It only holds the text and the tokens. Search with both in your app.',
    ],
    related: ['SearchField', 'FilterSheet', 'Chips'],
    props: {
      label: 'Shows in the empty field, and names it for screen readers.',
      tokens: 'The filters that are set.',
      onTokensChange: 'Gets the new list when a filter is added or removed.',
    },
  },
  RecentSearches: {
    notes: [
      'It renders nothing when `items` is empty.',
      'It stores nothing. Keep the list on the device to have it back after a restart.',
    ],
    related: ['SearchField', 'SearchHeader', 'NothingFound'],
    props: {
      label: 'Names the list for screen readers. It is not visible.',
      items: 'The searches, with the latest first. Each text may be there only once.',
      onPick: 'Gets the text of the search that was pressed.',
      onRemove: 'Gets the text of the search to remove.',
    },
  },
  RichTextField: {
    notes: [
      'The input shows plain text on every platform, because a text area on the web has only one style. The styled text is in the preview below.',
      'The preview appears once something is styled.',
    ],
    related: ['useRichText', 'FormatBar', 'RichText'],
    props: { lines: 'How many lines it is high at first, 4 unless set. It grows with the text.' },
  },
  useRichText: {
    notes: [
      'Your state holds the text as a list of `TextBlock`, one for each line. It is plain data that you can store as JSON.',
      'It keeps up to 100 undo steps. A typed word counts as one.',
      'Give the same editor to the `RichTextField` and its `FormatBar`.',
    ],
    related: ['RichTextField', 'FormatBar', 'RichText'],
  },
  FormatBar: {
    notes: [
      'Without a selection, a style applies to what is typed next.',
      'Unless you set `items`, italic is left out in Arabic, whose letters have none.',
    ],
    related: ['RichTextField', 'useRichText', 'Toolbar'],
    props: {
      items:
        'The buttons and their order. Bold, italic, underline, strike, bullets and undo unless set.',
    },
  },
  RichText: {
    notes: ['Lines of the kind `number` that follow each other count up from 1.'],
    related: ['RichTextField', 'useRichText', 'Text'],
    props: { value: 'The lines of the text, as `useRichText` hands them to your state.' },
  },
  Sentence: {
    notes: [
      'Word order differs between languages. Translate the whole sentence, not the words around the choices.',
      'It wraps like text, also between a choice and the words after it.',
    ],
    related: ['SentencePick', 'SentenceTime', 'RepeatRule'],
    props: { label: 'Names the form for screen readers. It is not visible.' },
  },
  SentencePick: {
    notes: ['The list opens in a sheet with the `label` as its title.'],
    related: ['Sentence', 'SentenceTime', 'Select'],
  },
  SentenceContext: {
    notes: [
      '`Text` sets it on Apple TV only, where a button inside a text does not take over its style. On other platforms it is undefined unless you set it.',
      '`Link` reads it already.',
    ],
    related: ['Link', 'Text', 'isAppleTv'],
  },
};

export { details };
