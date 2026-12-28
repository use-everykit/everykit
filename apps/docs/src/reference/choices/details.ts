import { type Details } from '@/catalog';

/** The keys that all sliders share. */
const SLIDER_KEYS =
  'On the web, the arrow keys move it by one step, page up and page down by ten. Home and end go to the ends.';

const details: Readonly<Record<string, Details>> = {
  Checkbox: {
    notes: [
      'A press on a `mixed` box checks it.',
      'The text belongs to the touch area, and screen readers hear it together with the detail.',
      'On the web, the space bar checks it.',
    ],
    related: ['Switch', 'Chips', 'Checklist', 'Consent'],
    props: {
      children: 'The text next to the box.',
      detail: 'A smaller line below the text.',
      onChange: 'Gets whether it is checked now. Never gets `mixed`.',
    },
  },
  Switch: {
    notes: [
      'Use it for something that changes right away. In a form with a save button, use a `Checkbox`.',
      'On the web, the space bar flips it.',
    ],
    related: ['Checkbox', 'Segments', 'WatchToggle'],
    props: {
      children: 'What it turns on.',
      value: 'Whether it is on.',
    },
  },
  RadioGroup: {
    notes: [
      'On the web, the tab key stops once at the group. The arrow keys then move and choose.',
      'Pass `undefined` as the value to start with nothing chosen.',
    ],
    related: ['Segments', 'Select', 'Checkbox'],
    props: {
      label: 'Names the group for screen readers. It is not visible, so put a heading above.',
      options: 'The rows, each with a value and a label.',
      value: 'The chosen one.',
    },
  },
  Segments: {
    notes: [
      'When the longest word does not fit, the options go below each other.',
      'On the web, the tab key stops once at the group. The arrow keys then move and choose.',
      'To switch between parts of a page, use `Tabs`, which has the roles for that.',
    ],
    related: ['Tabs', 'RadioGroup', 'Chips'],
    props: {
      label: 'Names the group for screen readers. It is not visible.',
      value: 'The chosen one. There is always one.',
    },
  },
  Chips: {
    notes: [
      'Each chip is a checkbox for screen readers.',
      'For a choice of only one, use `Segments` or `RadioGroup`.',
    ],
    related: ['FilterSheet', 'WishFilter', 'Tag', 'Segments'],
    props: {
      label: 'Names the group for screen readers. It is not visible.',
      options: 'The chips, with an icon if you like.',
      onChange: 'Gets all values that are on now.',
    },
  },
  Slider: {
    notes: [
      SLIDER_KEYS,
      'Screen readers hear the text from `format`, so add the unit there.',
      'In a right-to-left language the lowest value is on the right.',
      'Put it in the `ScrollView` of this library. Inside the one from React Native, the page can scroll while people drag.',
    ],
    related: ['RangeSlider', 'StopSlider', 'Stepper', 'ScrollView'],
    props: {
      min: 'The value at the start of the line.',
      max: 'The value at the end of the line.',
      step: 'The distance between two values. Can be a fraction such as 0.5.',
      onChange: 'Gets the new value, also while the thumb is dragged.',
    },
  },
  RangeSlider: {
    notes: [
      'A press on the line moves the nearer thumb. The two cannot pass each other.',
      `Each thumb takes the focus on its own. ${SLIDER_KEYS}`,
      'Put it in the `ScrollView` of this library. Inside the one from React Native, the page can scroll while people drag.',
    ],
    related: ['Slider', 'FilterSheet', 'ScaleBar'],
    props: {
      value: 'The lowest and the highest value, such as `[75, 200]`.',
      min: 'The value at the start of the line.',
      max: 'The value at the end of the line.',
      format: 'Turns a value into text, such as "$75". Screen readers hear it too.',
      onChange: 'Gets both values, also while a thumb is dragged.',
    },
  },
  StopSlider: {
    notes: [
      'Screen readers hear the name of the position in place of a number.',
      'The label is only read aloud. What people see is the name of the chosen position.',
    ],
    related: ['Slider', 'Segments', 'RadioGroup'],
    props: {
      label: 'Names the slider for screen readers.',
      value: 'The chosen position.',
    },
  },
  Stepper: {
    notes: [
      'The buttons turn gray at `min` and `max`.',
      'For large numbers, a `Slider` or a `UnitField` takes fewer presses.',
    ],
    related: ['AddStepper', 'GuestPicker', 'Slider', 'UnitField'],
    props: {
      min: 'The lowest value. 0 when left out.',
      max: 'The highest value. There is no limit when left out.',
      step: 'How much one press adds or takes away. 1 when left out.',
    },
  },
  GuestPicker: {
    notes: [
      'Once `max` is reached, the plus buttons of all kinds without a `max` of their own turn gray.',
      'It does not know any rules between kinds, such as one adult for each child.',
    ],
    related: ['Stepper', 'StayCard', 'DateRangeField'],
    props: {
      label: 'Names the group for screen readers. It is not visible.',
      options: 'The kinds of guests, each with a label and its own limits.',
      value: 'How many there are of each kind.',
      hint: 'A last row for the rules, such as how many people a room sleeps.',
    },
  },
  TipPicker: {
    notes: [
      'What rounding up adds goes to the tip.',
      'To get the same amounts for the payment, call `tipOn`.',
      'The default options are none, 10, 12 and 15 percent. Pass your own for a country with other habits.',
    ],
    related: ['tipOn', 'BillSplit', 'Receipt'],
    props: {
      label: 'Names the options for screen readers. It is not visible.',
      bill: 'The amount before the tip.',
      value: 'The chosen part of the bill, such as 0.15.',
      roundUp: 'Whether the total is a whole amount.',
    },
  },
  Rating: {
    notes: [
      'With `onChange` it is a group of radio buttons, and the arrow keys choose a star on the web.',
      'Without `onChange` it is one picture for screen readers, with the number of stars as its text.',
      'There is no way back to zero stars. Add a button for that if you need it.',
    ],
    related: ['Review', 'RatingBreakdown', 'RatePrompt', 'ScoreScale'],
    props: {
      label: 'What is rated, for screen readers. It is not visible.',
      max: 'How many stars there are.',
      size: 'Stars of 18 or 32 points.',
    },
  },
  ScoreScale: {
    notes: [
      'More than seven numbers go into two rows.',
      'The words for the ends show only when you pass both `lowest` and `highest`.',
    ],
    related: ['AgreementScale', 'Rating', 'MoodPicker'],
    props: {
      value: 'The chosen number, or `undefined` before the answer.',
      min: 'The first number.',
      max: 'The last number.',
      highest: 'What the highest score means, such as "always".',
    },
  },
  AgreementScale: {
    notes: [
      'The five answers come from `agreement` in the labels of the provider. Pass your own there to change the words.',
      'Before the first answer the words for both ends show below. After that, the chosen one.',
    ],
    related: ['ScoreScale', 'MoodPicker', 'RadioGroup'],
  },
  MoodPicker: {
    notes: [
      'The names of the faces come from `moods` in the labels of the provider.',
      'The name shows below once a face is chosen.',
    ],
    related: ['ScoreScale', 'Rating', 'HabitWeek'],
    props: {
      label: 'The question, for screen readers. It is not visible.',
    },
  },
  Swatches: {
    notes: [
      'A color close to the background gets an outline.',
      'The name of a color is only read aloud. Write the chosen one next to the swatches for people who cannot tell them apart.',
    ],
    related: ['ColorMixer', 'VariantGrid', 'contrast'],
    props: {
      label: 'Names the group for screen readers. It is not visible.',
      options: 'The colors, each with a name.',
      value: 'The chosen color.',
    },
  },
  ColorMixer: {
    notes: [
      'It asks for a contrast of 4.5 to 1, which is what WCAG AA wants for normal text.',
      'When the contrast is too low, a button makes the color darker or lighter until it passes.',
      'The hue and the strength follow OKLCH, so the lightness looks the same in every hue.',
    ],
    related: ['Swatches', 'contrast', 'createTheme'],
    props: {
      onChange: 'Gets the new color as hex, also while a slider is dragged.',
    },
  },
  SizePicker: {
    notes: [
      'On a narrow screen there are fewer columns, so that the text of a size does not break inside a word.',
      'A size that is sold out can still be chosen. Check for it before you add it to the cart.',
      'Screen readers hear "sold out" and "your usual size" along with the size.',
    ],
    related: ['VariantGrid', 'Product', 'BodyMeasures'],
    props: {
      label: 'Names the sizes for screen readers. It is not visible.',
      options: 'The sizes. One with `soldOut` is crossed out.',
      value: 'The chosen size.',
      columns: 'The most sizes in one row.',
      hint: 'A line about the fit below the sizes.',
    },
  },
  VariantGrid: {
    notes: [
      'The row and the column of the chosen cell are tinted.',
      'Where there is no room for the names of the rows, they go above their cells.',
    ],
    related: ['SizePicker', 'Swatches', 'Product'],
    props: {
      label: 'Names the table for screen readers. It is not visible.',
      rows: 'Such as the colors. One with a `color` shows it next to the name.',
      columns: 'Such as the sizes.',
      value: 'The chosen row and column, or `undefined`.',
    },
  },
  SeatMap: {
    notes: [
      'Letters run from A across the aisle, so `2+2` gives A and B on one side, C and D on the other.',
      'Choosing one seat too many lets go of the one that was chosen first.',
      'The plan does not turn around in a right-to-left language.',
    ],
    related: ['FloorPlan', 'TrainTicket', 'BoardingPass'],
    props: {
      label: 'Names the plan for screen readers. It is not visible.',
      rows: 'How many rows there are, counted from 1.',
      taken: 'Seats that cannot be chosen, such as `["1A", "4C"]`.',
      max: 'How many seats one person can choose.',
    },
  },
  LanguagePicker: {
    notes: [
      'It does not change the language by itself. Pass the new one to `EverykitProvider` as `locale`, along with `direction` and `labels`.',
      'The value has to be a language tag. Screen readers use it to pronounce the name.',
    ],
    related: ['EverykitProvider', 'arabicLabels', 'TextSizePicker'],
    props: {
      label: 'Names the list for screen readers. It is not visible.',
      options: 'The languages, each with its own name and a translation.',
      value: 'The tag of the chosen language.',
    },
  },
  TextSizePicker: {
    notes: [
      'The sizes are 1, 1.35 and 1.7. Your app has to apply the chosen one to its text.',
      'Start with `closestTextSize`, which finds the step nearest to the text size of the phone.',
      'The sample keeps the height of the largest size, so the buttons do not move.',
    ],
    related: ['closestTextSize', 'LanguagePicker', 'Text'],
    props: {
      onChange: 'Gets 1, 1.35 or 1.7.',
    },
  },
  PermissionGrid: {
    notes: [
      'Each cell is a checkbox that screen readers name by role and action, such as "Guest, Invite people".',
      'On a narrow screen the names of the roles move into the cells.',
      'It only shows and changes the rights. Your server has to enforce them.',
    ],
    related: ['Checkbox', 'VariantGrid', 'AccountSwitcher'],
    props: {
      label: 'Names the table for screen readers. It is not visible.',
      roles: 'The columns. A `locked` role shows a lock and cannot be changed.',
      actions: 'The rows.',
      value: 'The roles that are allowed each action.',
    },
  },
  Consent: {
    notes: [
      'The button says what a press allows: only what is needed, a number of things, or all of them.',
      'Start with an empty value. In the EU, boxes that are checked in advance do not count as consent.',
      'It keeps no record. Store the answer and its date yourself.',
    ],
    related: ['Checkbox', 'DataChoices', 'PermissionPrompt'],
    props: {
      label: 'Names the group for screen readers. It is not visible.',
      parts: 'The things to agree to, each with a label and a detail.',
      onSubmit: 'Runs when the button below is pressed.',
    },
  },
  WishFilter: {
    notes: [
      'A name that is ruled out gets a line through it.',
      'Each row is a group of three radio buttons for screen readers.',
    ],
    related: ['Chips', 'FilterSheet', 'DishList'],
    props: {
      label: 'Names the list for screen readers. It is not visible.',
      options: 'The rows.',
      onChange: 'Gets the wishes for all options.',
    },
  },
  Ranking: {
    notes: [
      'It uses buttons and not dragging, so it works with a keyboard, a screen reader and a TV remote.',
      'After a move, a line below says the new place, and screen readers announce it.',
    ],
    related: ['Leaderboard', 'BoardColumn', 'RadioGroup'],
    props: {
      label: 'Names the list for screen readers. It is not visible.',
      onChange: 'Gets the items in their new order.',
    },
  },
  Shares: {
    notes: [
      'Moving one share changes the others in proportion to their size.',
      'The lock on a row keeps its amount. If all other rows are locked, nothing moves.',
      'Without `format` an amount shows as a percentage, so the shares should add up to 100.',
    ],
    related: ['Slider', 'SplitBar', 'BillSplit'],
    props: {
      label: 'Names the group for screen readers. It is not visible.',
      format: 'Turns an amount into text, such as "$600".',
      onChange: 'Gets all shares, also when only a lock has changed.',
    },
  },
};

export { details };
