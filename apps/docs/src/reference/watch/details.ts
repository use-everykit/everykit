import { type Details } from '@/catalog';

const details: Readonly<Record<string, Details>> = {
  WatchScreen: {
    notes: [
      'It is black with the dark colors of your theme, even in a light app.',
      'Swiping to the right only goes back on Wear OS. A `WatchFrame` ignores `onBack`.',
      'Content that is shorter than the screen stands in the middle. Longer content scrolls and gets a mark at the edge that shows how far down it is.',
    ],
    related: ['WatchList', 'WatchText', 'WatchFrame', 'useWatchShape'],
  },
  WatchList: {
    notes: [
      'The title is a heading for screen readers.',
      'Use one list for each topic. Between two lists there is a gap, between rows only a thin line.',
    ],
    related: ['WatchRow', 'WatchToggle', 'WatchButton', 'Group'],
  },
  WatchRow: {
    notes: [
      'The value moves below the text when there is no room beside it.',
      'With `checked` and `onPress` it is a checkbox for screen readers, with `onPress` alone a button.',
    ],
    related: ['WatchList', 'WatchTasks', 'WatchToggle'],
    props: {
      detail: 'A smaller line below the title.',
    },
  },
  WatchButton: {
    notes: ['Long text wraps to a second line instead of being cut.'],
    related: ['WatchIconButton', 'WatchList', 'Button'],
    props: {
      variant:
        'Primary for the main action of the page, secondary for the others, danger for what cannot be undone.',
    },
  },
  WatchIconButton: {
    notes: ['The medium size is 52 points wide and the large one 76.'],
    related: ['WatchButton', 'IconButton'],
    props: {
      variant: 'How strongly it stands out. Secondary when left out.',
    },
  },
  WatchChoice: {
    notes: [
      'On the web the arrow keys move between the options when only one can be picked.',
      'The label is not drawn. Put the question in the title of the `WatchScreen`.',
    ],
    related: ['WatchToggle', 'WatchTasks', 'RadioGroup'],
    props: {
      several: 'Turns the rows into checkboxes. `value` and `onChange` then use a list.',
      options: 'The rows, each with a `value` for your code and a `label` to read.',
    },
  },
  WatchToggle: {
    notes: ['The whole row can be pressed. Screen readers call it a switch.'],
    related: ['WatchChoice', 'WatchList', 'Switch'],
    props: {
      detail: 'A smaller line below the title.',
    },
  },
  WatchDialog: {
    notes: [
      'Close it yourself in `onConfirm`. It only calls `onClose` for no.',
      'Both answers are icons, a cross and a check, so the question has to make sense with yes and no.',
    ],
    related: ['WatchMessage', 'WatchNotification', 'Dialog'],
    props: {
      onConfirm: 'Runs for yes.',
      detail: 'A smaller line below the question.',
      danger: 'Makes the button for yes red.',
    },
  },
  WatchMessage: {
    notes: [
      'A `done` message closes after 2.5 seconds, or sooner with a press on it.',
      'Without `onRetry` a failure has a button that closes it.',
    ],
    related: ['WatchDialog', 'WatchScreen', 'useToast'],
    props: {
      detail: 'A smaller line below the title.',
    },
  },
  WatchText: {
    notes: [
      'In a `WatchFrame` it grows with the text size of the phone up to 1.24 times, the largest a watch allows.',
      'It has no margins. Set the space between lines with a `gap` on the view around them.',
    ],
    related: ['WatchScreen', 'Text'],
    props: {
      variant:
        'From large to small: `display` (40 points), `title` (19), `body` (16) and `small` (14).',
      weight: 'Semibold for `display` and `title`, regular for the others, unless set.',
      color: 'A color of the theme, by its name.',
    },
  },
  WatchFrame: {
    notes: [
      'Dialogs and messages inside it cover the drawn watch only, not the page around it.',
      'The crown does nothing here. Pages scroll with a finger or the mouse wheel.',
      'The frame adds 8 points on each side to `size`.',
    ],
    related: ['WatchScreen', 'useWatchShape'],
    props: {
      round: 'A round screen. Set it to false for a square one.',
    },
  },
  useWatchShape: {
    notes: [
      'Inside a `WatchFrame` it returns the size of the drawn watch, elsewhere the size of the window.',
      'Android does not tell React Native whether a screen is round, so equal width and height count as round.',
    ],
    related: ['WatchFrame', 'WatchScreen', 'useWindowSize'],
  },
  WatchTimer: {
    notes: [
      'The time is read from the clock, so it stays right while the watch sleeps or the app is closed.',
      'It fills the whole screen, so do not put it inside a `WatchScreen`.',
      'After the end, the button for one more minute starts a new timer of one minute.',
    ],
    related: ['WatchStopwatch', 'WatchMessage', 'Countdown'],
  },
  WatchStopwatch: {
    notes: [
      'The time is read from the clock, so it stays right while the watch sleeps or the app is closed.',
      'Tenths of a second only show while it is stopped, as redrawing them would keep the screen busy.',
      'It fills the whole screen, so do not put it inside a `WatchScreen`.',
    ],
    related: ['WatchTimer', 'WatchWorkout'],
  },
  WatchTimePicker: {
    notes: [
      'The crown turns the hours first. Press the minutes to turn those.',
      '`value` is always on the 24 hour clock. The wheels follow the language of the app and show AM or PM where that is usual.',
      'It fills the whole screen, so do not put it inside a `WatchScreen`.',
    ],
    related: ['WatchStepper', 'WatchTimer', 'TimeField'],
    props: {
      onDone: 'Runs for the check button. Close the page there.',
    },
  },
  WatchStepper: {
    notes: [
      'On Wear OS the crown changes the value too. The two buttons work everywhere.',
      'It fills the whole screen, so do not put it inside a `WatchScreen`.',
    ],
    related: ['WatchTimePicker', 'WatchHome', 'Stepper'],
    props: {
      min: 'The lowest value. The minus button turns off there.',
      max: 'The highest value.',
      step: 'How much one press or one notch of the crown changes.',
    },
  },
  WatchKeypad: {
    notes: [
      'Each digit shows as a dot. The keys keep their order in right to left languages.',
      'After a wrong code the next digit starts over, so nobody has to delete four digits.',
      'It fills the whole screen, so do not put it inside a `WatchScreen`.',
    ],
    related: ['WatchDialog', 'WatchMessage'],
    props: {
      length: 'How many digits the code has.',
    },
  },
  WatchFace: {
    notes: [
      'It cannot be set as the face of a watch. Wear OS reads those from a file in its Watch Face Format.',
      'Screen readers get the time, the rings and the line as one picture.',
      '`line` moves above the middle while the long hand would cover it.',
    ],
    related: ['WatchRings', 'WatchFrame'],
    props: {
      variant: 'Hands for an analog face, digits for a digital one.',
    },
  },
  WatchTasks: {
    notes: [
      'Put it inside a `WatchScreen`, which adds the title and the scrolling.',
      'What is done stays in its place and gets a line through it.',
    ],
    related: ['WatchRow', 'WatchChoice'],
    props: {
      tasks: 'The list, in the order you want it to have.',
    },
  },
  WatchCalendar: {
    notes: [
      'Put it inside a `WatchScreen`, which adds the title and the scrolling.',
      'Events that are over disappear. When none are left, a line of text says so.',
    ],
    related: ['WatchDeparture', 'WatchNotification', 'DayAgenda'],
  },
  WatchWeather: {
    notes: [
      'Put it inside a `WatchScreen`, which adds the title and the scrolling.',
      'It does not load a forecast. Pass the degrees in the unit you want to show.',
    ],
    related: ['WatchCalendar', 'WeatherNow'],
  },
  WatchHome: {
    notes: [
      'The heating goes from 5 to 30 degrees in steps of 0.5.',
      'It fills the whole screen, so do not put it inside a `WatchScreen`.',
    ],
    related: ['WatchToggle', 'WatchStepper'],
    props: {
      lights: 'The lights to list, each with a `value` for your code and a `label` to read.',
      heating: 'Adds a row for the heating, which opens a dial.',
    },
  },
  WatchNotification: {
    notes: [
      'It is a page in your app. To reach someone while the app is closed, send a notification through the system.',
      'It fills the whole screen, so do not put it inside a `WatchScreen`.',
    ],
    related: ['WatchReplies', 'WatchDialog', 'WatchMessage'],
    props: {
      detail: 'A line below the title, such as who sent it.',
    },
  },
  WatchReplies: {
    notes: [
      'Put it inside a `WatchScreen`, which adds the title and the scrolling.',
      'It does not record speech. Start your own speech recognition in `onSpeak`.',
    ],
    related: ['WatchNotification', 'WatchMessage'],
    props: {
      onReply: 'Gets the text of the answer that was pressed.',
    },
  },
  WatchCall: {
    notes: [
      'It only draws the call. Ringing, sound and the connection are up to your app.',
      'Set `answeredAt` in `onAnswer`. The time of the call counts from there.',
      'It fills the whole screen, so do not put it inside a `WatchScreen`.',
    ],
    related: ['WatchNotification', 'WatchPlayer'],
    props: {
      name: 'Who is calling.',
      onAnswer: 'Runs for the green button. Set `answeredAt` here.',
      isMuted: 'Whether the microphone is off.',
      onMutedChange: 'Gets the new state when someone presses the microphone.',
    },
  },
  WatchPlayer: {
    notes: [
      'The volume moves in steps of 5 percent and shows along the edge of the screen.',
      'The skip buttons keep their sides in right to left languages.',
      'It fills the whole screen, so do not put it inside a `WatchScreen`.',
    ],
    related: ['WatchCall', 'WatchStepper'],
    props: {
      artist: 'A smaller line below the title.',
      onPrevious: 'Runs for the button that goes back a track.',
      onNext: 'Runs for the button that skips to the next track.',
      isPlaying: 'Whether music is playing. Shows a pause button then.',
      onPlayingChange: 'Gets true for play and false for pause.',
    },
  },
  WatchDirections: {
    notes: [
      'Screen readers read the new turn aloud when `text` changes.',
      'It does not use the location. Update the props from your own route.',
      'It fills the whole screen, so do not put it inside a `WatchScreen`.',
    ],
    related: ['WatchDeparture', 'WatchWorkout'],
  },
  WatchDeparture: {
    notes: [
      'Put it inside a `WatchScreen`, which adds the title and the scrolling.',
      'Departures that have left disappear. A delayed one counts from its expected time.',
      'When the next one leaves in an hour or more, it shows the time instead of the minutes.',
    ],
    related: ['Departures', 'WatchDirections', 'WatchCalendar'],
  },
  WatchTicket: {
    notes: [
      'It draws the code but does not encode it. Pass the squares of a QR code or the widths of the bars.',
      'Turn the screen to full brightness in your app while it is open, or some scanners will not read it.',
      'It fills the whole screen, so do not put it inside a `WatchScreen`.',
    ],
    related: ['WatchPay', 'BoardingPass', 'EventPass'],
    props: {
      code: 'The code as rows of squares or as widths of bars.',
      detail: 'A line below the title, such as the time or the gate.',
    },
  },
  WatchPay: {
    notes: [
      'It takes no payment itself. Start yours in `onPay` and set `busy` until the bank answers.',
      'Amounts of more than eight characters get smaller digits.',
      'It fills the whole screen, so do not put it inside a `WatchScreen`.',
    ],
    related: ['WatchTicket', 'WatchMessage'],
    props: {
      amount: 'In the main unit of the currency, such as 13.4 for 13.40 euros.',
      busy: 'While the payment is under way. Shows a clock and takes no presses.',
      onPay: 'Runs for the button that pays.',
    },
  },
  WatchWorkout: {
    notes: [
      'The time is read from the clock, so it stays right while the watch sleeps or the app is closed.',
      'While it is paused, a pause icon takes the place of the sport.',
      'It fills the whole screen, so do not put it inside a `WatchScreen`.',
    ],
    related: ['WatchHeartRate', 'WatchStopwatch', 'WatchDialog'],
    props: {
      heart: 'The heart rate now and its zone from 1 to 5, drawn as a bar.',
    },
  },
  WatchRings: {
    notes: [
      'Put it inside a `WatchScreen`, which adds the title and the scrolling.',
      'With a single goal its percentage stands in the ring.',
      'The rings are hidden from screen readers, which read the rows instead.',
    ],
    related: ['GoalRings', 'WatchHeartRate', 'WatchFace'],
  },
  WatchHeartRate: {
    notes: [
      'Put it inside a `WatchScreen`, which adds the title and the scrolling.',
      'The chart uses the lowest and the highest reading as its bottom and top.',
      'It does not read a sensor. Pass the rates from your health library.',
    ],
    related: ['WatchWorkout', 'WatchSleep'],
  },
  WatchSleep: {
    notes: [
      'Put it inside a `WatchScreen`, which adds the title and the scrolling.',
      'The time awake is left out of the total at the top.',
    ],
    related: ['WatchHeartRate', 'WatchRings'],
  },
  WatchMedicine: {
    notes: [
      'Put it inside a `WatchScreen`, which adds the title and the scrolling.',
      'It plans no reminder. Schedule a notification in `onLater`.',
    ],
    related: ['WatchNotification', 'WatchMessage'],
    props: {
      detail: 'A smaller line below, such as how to take it.',
      onTaken: 'Runs for the button that says it is taken.',
      onLater: 'Runs for the button that asks again later.',
    },
  },
  WatchBreathing: {
    notes: [
      'The ring moves once a second.',
      'Pressing start after the last breath begins again.',
      'It fills the whole screen, so do not put it inside a `WatchScreen`.',
    ],
    related: ['WatchTimer', 'WatchHeartRate'],
    props: {
      pace: 'Seconds for breathing in, holding and breathing out. Leave out `hold` to skip it.',
    },
  },
};

export { details };
