import { type CatalogGroup } from './types';

const watch: CatalogGroup = {
  slug: 'watch',
  title: 'Watch',
  icon: 'watch',
  summary: 'Everything for Wear OS, from rows and buttons to whole pages for a wrist.',
  entries: {
    WatchScreen: {
      summary:
        'A page for Wear OS with a title and the time. The crown scrolls it, and text stays off the round edge.',
      keywords: 'wear os page scaffold rotary scroll round',
    },
    WatchList: {
      summary:
        'Joins rows, toggles and wide buttons on a watch into one block, with an optional title above.',
      keywords: 'wear os list group section scaling',
    },
    WatchRow: {
      summary:
        'A list row for a watch with an icon, a title, a detail and a value. Opens a page or ticks off.',
      keywords: 'wear os chip list item card checkbox',
    },
    WatchButton: {
      summary: 'A button as wide as the watch screen, in three variants and with a busy state.',
      keywords: 'wear os chip full width action',
    },
    WatchIconButton: {
      summary:
        'A round icon button for a watch in two sizes, for things like play, volume or starting a run.',
      keywords: 'wear os round compact button icon',
    },
    WatchChoice: {
      summary: 'Radio buttons for the wrist. With `several` the rows become checkboxes.',
      keywords: 'wear os radio checkbox select picker options',
    },
    WatchToggle: {
      summary: 'A switch in a row of its own, for settings on a watch that apply right away.',
      keywords: 'wear os switch toggle chip setting',
    },
    WatchDialog: {
      summary:
        'Asks a yes or no question over the whole watch screen, for example before something is deleted.',
      keywords: 'wear os confirm alert dialog modal',
    },
    WatchMessage: {
      summary: 'Tells the wearer that something is done or has failed, with a button to try again.',
      keywords: 'wear os confirmation toast success error snackbar',
    },
    WatchText: {
      summary: 'Text for Wear OS in four sizes, from small print to a number that fills the line.',
      keywords: 'wear os typography font label heading',
    },
    WatchFrame: {
      summary:
        'Draws a watch on a phone or a web page, so that you can preview Wear OS screens there.',
      keywords: 'watch preview mockup simulator device frame',
    },
    useWatchShape: {
      summary:
        'Hook for the width and height of the watch screen, and whether it is round or square.',
      keywords: 'wear os screen size round square dimensions',
    },
    WatchTimer: {
      summary:
        'A countdown timer for a watch. Time left runs along the edge, and one button adds a minute.',
      keywords: 'wear os countdown kitchen timer minutes',
    },
    WatchStopwatch: {
      summary:
        'Stopwatch for Wear OS with laps, tenths of a second once it stops, and a reset button.',
      keywords: 'wear os chronometer lap split time',
    },
    WatchTimePicker: {
      summary: 'Two wheels to set hours and minutes on a watch, turned with the crown or a finger.',
      keywords: 'wear os time picker wheel alarm clock',
    },
    WatchStepper: {
      summary:
        'Sets one number on the whole screen with the crown or two buttons, such as an oven temperature.',
      keywords: 'wear os stepper counter number input rotary',
    },
    WatchKeypad: {
      summary: 'Number keys for a watch, to enter a door code or a PIN of a few digits.',
      keywords: 'wear os pin code passcode number pad',
    },
    WatchFace: {
      summary:
        'A picture of an analog or digital watch face, with up to two progress rings and a line of text.',
      keywords: 'wear os watch face analog digital complication',
    },
    WatchTasks: {
      summary: 'A to-do or shopping list for the wrist that counts how many items are ticked off.',
      keywords: 'wear os todo checklist shopping list',
    },
    WatchCalendar: {
      summary:
        "Today's agenda on a watch. The current or next event is large and the later ones are below.",
      keywords: 'wear os agenda schedule events today',
    },
    WatchWeather: {
      summary: 'The weather now in large type and a row for each of the next hours, for a watch.',
      keywords: 'wear os forecast temperature hourly rain',
    },
    WatchHome: {
      summary:
        'Smart home page for a watch with light switches, an all off button and a heating dial.',
      keywords: 'wear os smart home lights thermostat heating',
    },
    WatchNotification: {
      summary:
        'One notification on the whole watch screen, with quick answers as buttons below it.',
      keywords: 'wear os alert push notification quick actions',
    },
    WatchReplies: {
      summary: 'Ready-made answers to a message on a watch, and a button for dictating one.',
      keywords: 'wear os quick reply canned response dictation',
    },
    WatchCall: {
      summary:
        'An incoming call on a watch, with answer and decline, then a timer, mute and hang up.',
      keywords: 'wear os phone incoming call answer decline',
    },
    WatchPlayer: {
      summary:
        'Music controls for the wrist with play, pause and skip. The crown changes the volume.',
      keywords: 'wear os media player music volume controls',
    },
    WatchDirections: {
      summary:
        'The next turn for walking or cycling, with the distance to it and the time of arrival.',
      keywords: 'wear os navigation turn by turn directions',
    },
    WatchDeparture: {
      summary:
        'Minutes until the next bus or train leaves, with its track, delays and the later departures.',
      keywords: 'wear os bus train timetable departures transit',
    },
    WatchTicket: {
      summary:
        'Shows a QR code or barcode on a watch, black on white and as large as the screen allows.',
      keywords: 'wear os qr code barcode boarding pass',
    },
    WatchPay: {
      summary:
        'Payment screen for a watch with the payee, the amount, the card and one button to pay.',
      keywords: 'wear os payment checkout wallet pay',
    },
    WatchWorkout: {
      summary:
        'A running workout on a watch with one large number, the time, the heart rate zone, pause and end.',
      keywords: 'wear os exercise run cycling fitness tracker',
    },
    WatchRings: {
      summary: 'Daily goals as up to three activity rings on a watch, with a row of text for each.',
      keywords: 'wear os activity rings fitness goals progress',
    },
    WatchHeartRate: {
      summary:
        'Current heart rate on a watch, with a line chart of earlier readings and their range.',
      keywords: 'wear os pulse bpm heart rate chart',
    },
    WatchSleep: {
      summary: 'How long someone slept, and when the deep, light, dream and awake stages came.',
      keywords: 'wear os sleep tracker stages rem deep',
    },
    WatchMedicine: {
      summary:
        'A medication reminder for the wrist, with one button for taken and one to be asked again later.',
      keywords: 'wear os pill reminder medication dose snooze',
    },
    WatchBreathing: {
      summary:
        'A breathing exercise that counts each breath in, hold and breath out while a ring fills and empties.',
      keywords: 'wear os breathe meditation mindfulness relax',
    },
  },
};

export { watch };
