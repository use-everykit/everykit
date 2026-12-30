# @everykit/ui

![Everykit, a React Native and Expo UI library, on phones, tablets, the web, a Mac, TVs and a watch](https://raw.githubusercontent.com/use-everykit/everykit/main/.github/images/platforms.jpg)

Everykit is an open source UI library for React Native and Expo, with 307 components, 348 icons and 21 themes. You write a screen once in TypeScript, and the same code runs on phones, tablets, the web, computers and TVs. Watches have 36 components of their own.

🤖 Android &nbsp; 🍎 iPhone and iPad &nbsp; 🌐 Web &nbsp; 🪟 Windows &nbsp; 🐧 Linux &nbsp; 💻 Mac &nbsp; 📺 Android TV &nbsp; 🍏 Apple TV &nbsp; ⌚ Wear OS

📚 [Documentation](https://use-everykit.github.io/everykit/), with an example for every component

![A tour of Everykit: the platforms it runs on, a screen in code, the components, themes and icons](https://raw.githubusercontent.com/use-everykit/everykit/main/.github/images/tour.gif)

## 📦 Install

```sh
npx expo install @everykit/ui react-native-svg react-native-safe-area-context
```

## 🚀 Use

```tsx
import { Button, createTheme, EverykitProvider, Group, TextField } from '@everykit/ui';
import { useState, type FC } from 'react';

const theme = createTheme({ brand: '#4a1942' });

const App: FC = () => {
  const [city, setCity] = useState<string>('');

  return (
    <EverykitProvider theme={theme}>
      <TextField label="City" value={city} onChange={setCity} />
      <Group direction="row" equal>
        <Button variant="secondary">Cancel</Button>
        <Button icon="check">Save</Button>
      </Group>
    </EverykitProvider>
  );
};
```

## 🛠️ Setup

Put one `EverykitProvider` around the app. Toasts, confirms and action sheets need it.

```tsx
<EverykitProvider
  theme={theme}
  scheme="system"
  locale="de"
  labels={{ cancel: 'Abbrechen', close: 'Schließen' }}
>
  <App />
</EverykitProvider>
```

- `theme` comes from `createTheme`, or is one of `themes`. See below.
- `scheme` is `system`, `light` or `dark`. It follows the device when left out.
- `locale` is a language tag such as `en-GB` or `ar`. Dates, numbers and money are written its way. The default is `en`.
- `labels` replaces the words that components say on their own, such as "Close" or "3 of 5". Pass only the ones you need. The rest stays in English. The `Labels` type lists them all, and `useLabels()` reads them.

## 🌍 Languages

Arabic comes with the library. Pass its labels and the direction along with the locale:

```tsx
import { arabicLabels, EverykitProvider } from '@everykit/ui';

<EverykitProvider
  locale="ar"
  direction="rtl"
  labels={arabicLabels}
  numerals="arab"
  monthNames="levant"
>
  <App />
</EverykitProvider>;
```

- `direction` is `ltr` or `rtl`, and can change while the app runs. Left out, it follows `I18nManager` on phones and the `dir` of the page on the web. It does not follow `locale`.
- `numerals` is `arab` for ١٢٣ or `latn` for 123. It counts for everything that components write: labels, dates, prices, axes, keypads and page numbers.
- `monthNames` is `levant` (كانون الثاني), `gulf` (يناير) or `maghreb` (جانفي).

The locale decides on the last two when they are left out. Fields read both kinds of digits and give your app 0 to 9. Card numbers, bank accounts, phone numbers and one-time codes keep 0 to 9 and run from left to right.

Text of your own can follow the same choices:

- `useNumber()` returns a function that writes a number.
- `numberFormatter(useLocale(), options)` and `dateFormatter(useLocale(), options)` take the options of `Intl`. Use them in place of `Intl`, which does not know these digits on iOS.
- `localizeDigits(text, locale)` changes the digits in a text.
- `isolate(name)` keeps a name or an amount in order inside a sentence that runs the other way, and `verbatim(code)` does so for a code or a phone number.

Charts over time, progress and sliders start at the right in Arabic. Media players, keypads, maps, floor plans, code and gauges do not turn around. Put `LeftToRight` around parts of your own that should not either.

## 🎨 Themes

`createTheme` works out light and dark colors from `brand`, and moves them until text on them is easy to read. `accent`, `corners` and `fonts` are optional.

There are 21 finished themes in `themes`: `aubergine`, `harbour`, `moss`, `brick`, `mono`, `graphite`, `slate`, `midnight`, `cobalt`, `sky`, `lagoon`, `jade`, `olive`, `honey`, `sand`, `cocoa`, `tangerine`, `cherry`, `rose`, `orchid` and `iris`. `mono` is black and white. In dark mode, `mono` and `midnight` have a black page.

Every color can be changed, for light and for dark. `extendTheme` does so for a finished theme, and `createTheme` takes the same options:

```tsx
const shop = extendTheme(themes.cobalt, {
  light: { primary: '#0a58ff', canvas: '#fafcff' },
  dark: { primary: '#7fb0ff' },
  corners: { outer: 10 },
});
```

| Color                                         | Used for                                                  |
| --------------------------------------------- | --------------------------------------------------------- |
| `canvas`, `surface`                           | Behind everything, and behind fields, rows and cards      |
| `ink`, `muted`, `line`                        | Text, text that matters less, and borders                 |
| `primary`, `onPrimary`                        | The main button and the chosen tab or chip, and the text on it    |
| `accent`, `onAccent`                          | The second color, and the text on it                      |
| `tint`, `onTint`                              | Quiet buttons and the chosen row of a list, and the text on them             |
| `good`, `warn`, `bad`, `note`                 | How something went                                        |
| `goodTint`, `warnTint`, `badTint`, `noteTint` | Behind those four                                         |
| `onBad`                                       | Text on a button that deletes                             |
| `scrim`, `hover`                              | Dims the page behind a dialog, and shows which button is under the mouse |

When a new `primary`, `accent`, `tint` or `bad` makes the text on it hard to read, that text changes too, unless you pass a color for it. The [theme maker](https://use-everykit.github.io/everykit/guides/theme-maker) shows your changes as you make them and writes the code.

Load custom fonts with `expo-font`, then pass the family names:

```tsx
createTheme({
  brand: '#4a1942',
  fonts: { regular: 'BricolageGrotesque_400Regular', semibold: 'BricolageGrotesque_600SemiBold' },
});
```

Few fonts have the letters of every language. Make a theme for each language, and pass the one that is needed:

```tsx
const looks = {
  en: createTheme({
    brand: '#4a1942',
    fonts: { regular: 'BricolageGrotesque_400Regular', semibold: 'BricolageGrotesque_600SemiBold' },
  }),
  ar: createTheme({
    brand: '#4a1942',
    fonts: { regular: 'Cairo_400Regular', semibold: 'Cairo_600SemiBold', minLineHeight: 1.6 },
  }),
};

<EverykitProvider theme={looks[language]} locale={language}>
  <App />
</EverykitProvider>;
```

`minLineHeight` is a share of the font size. It keeps the marks above and below tall letters from being cut. Arabic text gets 1.5 without it.

Your own components can read the current colors, corners and fonts from `useTheme()`.

## 🧱 Groups

`Group` joins what is inside it. Corners stay round on the outside and turn nearly square where two parts meet. Groups can hold other groups.

```tsx
<Group>
  <ListItem icon="user" title="Account" onPress={openAccount} />
  <ListItem icon="bell" title="Notifications" onPress={openNotifications} />
</Group>
```

## 🖱️ Mouse and keyboard

On the web, everything that can be pressed changes a little under the mouse and gets a ring when the keyboard reaches it. On an iPad with a pointer it gets the hover effect of the system. Use `Pressable` from this package instead of the one from React Native to have the same in your own components.

## 🖼️ Icons

```tsx
<Icon name="cart" />
<Icon name="heart" variant="solid" color="bad" />
<Icon name="user" variant="tint" mark="plus" label="Invite" />
```

`variant` is `line`, `tint` or `solid`. `mark` adds a small sign in the corner, and `crossedOut` draws a line through the icon. Screen readers skip an icon without a `label`.

## ⌚ Watches

The parts whose names start with `Watch` are for Wear OS. They need no native code of their own.

A watch does not run the app of the phone. It needs its own Android build, with `<uses-feature android:name="android.hardware.type.watch" />` in the manifest. The two can share their code, and `isWatch` tells them apart.

```tsx
import { useRouter } from 'expo-router';
import { useState, type FC } from 'react';

import { WatchDialog, WatchList, WatchRow, WatchScreen } from '@everykit/ui';

const Memo: FC = () => {
  const router = useRouter();
  const [isAsking, setIsAsking] = useState<boolean>(false);

  return (
    <>
      <WatchScreen showsTime title="Memo" onBack={router.back}>
        <WatchList>
          <WatchRow icon="mic" title="Tuesday" value="0:42" />
          <WatchRow icon="trash" title="Delete" onPress={() => setIsAsking(true)} />
        </WatchList>
      </WatchScreen>
      <WatchDialog
        danger
        open={isAsking}
        title="Delete the memo?"
        onClose={() => setIsAsking(false)}
        onConfirm={router.back}
      />
    </>
  );
};
```

- `WatchScreen` scrolls with the crown and keeps its first and last row clear of a round edge. It is black, with the dark colors of your theme.
- Pass `onBack` on every page but the first. Wear OS closes the whole app on a swipe to the right, and `onBack` makes that swipe go back instead.
- On Wear OS 5 the back button closes the app from any page, because React Native listens for it only from Android 16. See [the back button on a watch](#the-back-button-on-a-watch).
- `WatchReplies`, `WatchTasks`, `WatchCalendar`, `WatchDeparture` and `WatchWeather` go inside a `WatchScreen`. The other parts about one thing, such as `WatchCall` and `WatchPay`, take the whole screen in its place.
- On a page with a value to set, the crown turns that value and a finger scrolls.
- React Native cannot tell whether a screen is round. One that is as wide as it is high counts as round. Pass `round={false}` on a square watch.
- `WatchFrame` draws a watch on a phone or a web page.
- `WatchTimer`, `WatchStopwatch`, `WatchWorkout` and `WatchBreathing` take a `RunningTime`: the seconds up to the last start, and when that was. They read the rest from the clock, so they are right after the watch has slept. Keep the value in storage and they are right after the app was closed too. No code runs while a watch sleeps, so plan a notification for the end of a timer.

The watch parts have been tested on a round Wear OS 5 emulator, not yet on a real watch or with a screen reader.

React Native draws the pages of an app and nothing outside it. Tiles, complications and the face that people wear need native code or a file in the Watch Face Format, and this package has none of them. `WatchFace` is a picture of a face for a page of your app.

### The back button on a watch

Add this to `MainActivity.kt` to make the button go back one page, and close the app on the first one:

```kotlin
private val needsBackCallback: Boolean by lazy {
  Build.VERSION.SDK_INT < 36 && packageManager.hasSystemFeature(PackageManager.FEATURE_WATCH)
}

override fun onCreate(savedInstanceState: Bundle?) {
  super.onCreate(null)
  if (needsBackCallback) {
    onBackPressedDispatcher.addCallback(this) {
      isEnabled = false
      onBackPressed()
      isEnabled = true
    }
  }
}

override fun invokeDefaultOnBackPressed() {
  if (needsBackCallback) finish() else super.invokeDefaultOnBackPressed()
}
```

It needs the imports `android.content.pm.PackageManager`, `android.os.Build` and `androidx.activity.addCallback`.

## 🍎 iPhone and iPad

Since iOS 26 a swipe to the right goes back from anywhere on the page, not only from the edge. That would also happen to someone who drags a slider. The library has a small native part that stops it on sliders, charts, signatures and everything else that is dragged sideways. The next build of your app adds it, with CocoaPods and with Swift packages, and it starts by itself. Expo Go does not have it, so try sliders in a build of your own.

## 🪟 Windows and Linux

[Electron](https://www.electronjs.org) turns the web version of your app into a desktop app. An Expo project needs one more file and no changes to its screens. The [guide](https://use-everykit.github.io/everykit/platforms/windows-and-linux) has all the steps, up to the installers.

`Platform.OS` is `web` there. The library tells the browser whether the page is light or dark, so the scroll bars, which Windows and Linux always show, match your theme. React Native Windows is not supported yet.

## 💻 Mac

There are two ways. With Electron, the app for Windows and Linux also runs on a Mac, from the same project. The rest of this section is about native apps.

The components run in native Mac apps with [React Native macOS](https://github.com/microsoft/react-native-macos) 0.83 and React 19.2. There is no Expo for it, so add your fonts to the app itself.

React Native macOS has a few gaps, and Everykit fills those it runs into:

- It has no `Modal`. Dialogs, sheets and menus open inside the window, and the escape key closes them. They read the theme and the language, but no context of your own from between `EverykitProvider` and the dialog. Put such a context above the provider.
- It draws scrolled content from right to left as in a mirror. Use `ScrollView` from `@everykit/ui`, and give a `FlatList` the styles of `useScrollDirection()`:

```tsx
const direction = useScrollDirection();

<FlatList {...direction} data={orders} renderItem={renderOrder} />;
```

Add your own styles in an array, before the ones from the hook. On the other platforms the hook returns nothing to add.

- `useWindowDimensions` gives the size of the screen while another app is in front. `useWindowSize()` always gives the size of the window.

A small native part does the rest. `pod install` adds it, it starts by itself, and it works for the whole app, your own components included:

- The tab key goes from one button or field to the next, and stays inside an open dialog. For buttons, the person has to turn on "Keyboard navigation" in the system settings, as in every Mac app.
- The escape key leaves a text field. Without this it would end the app.
- VoiceOver can press buttons and move sliders.
- The page scrolls on when the mouse is over a long text field with nothing to scroll in it.

## 📺 TV

Everything can be used with the remote of an Android TV or an Apple TV. A ring shows where the remote is, the arrows move a slider while it has the ring, and the back key closes dialogs, sheets and menus.

An Android TV runs the same app as a phone. For the Play Store on TVs, the manifest also needs a `LEANBACK_LAUNCHER` category on the main activity, a banner, and `android.hardware.touchscreen` marked as not required.

An Apple TV needs [React Native tvOS](https://github.com/react-native-tvos/react-native-tvos) in place of React Native. The library has a small native part for it, which `pod install` adds and which starts by itself. It does two things for the whole app, your own components included:

- It shows everything twice as large. The screen is 1920 points wide, and 960 on an Android TV, so everything would look half as large as there. If your app already does this, or is drawn for 1920 points, set `EverykitEnlargesWindow` to `NO` in its Info.plist.
- It lets the remote scroll through a page without buttons, and stop at every row. By itself, an Apple TV stays where it is when no button is near.

The remote only looks straight ahead. Put a `FocusArea` around each part of the page that lies beside another:

```tsx
<View style={{ flexDirection: 'row' }}>
  <FocusArea style={{ width: 272 }}>{links}</FocusArea>
  <FocusArea style={{ flex: 1 }}>{page}</FocusArea>
</View>
```

On other platforms it is a plain `View`.

Known limits:

- On an Android TV, the arrows do not move a slider inside a dialog or a sheet.
- The keyboard of an Apple TV has no key for a new line, not even in a long text field.

## 🧩 Components

### Actions

| Component        | What it is                                                               |
| ---------------- | ------------------------------------------------------------------------ |
| `Button`         | Runs an action. Six variants, three sizes and a busy state               |
| `IconButton`     | A button with only an icon, named for screen readers                     |
| `FloatingButton` | The main action of a page, in the bottom corner                          |
| `SplitButton`    | A button with more options behind an arrow                               |
| `ProgressButton` | Starts a job, pauses it and shows how far along it is                    |
| `HoldButton`     | Has to be held down, for things that should not happen by accident       |
| `AskButton`      | Asks "are you sure" in its own place, where a dialog would be too much   |
| `BuyButton`      | Name on one side and price on the other, with a quantity if you want one |
| `AddStepper`     | Add to basket, then a stepper                                            |
| `FollowButton`   | Follow, requested and following, with a choice of notifications          |
| `SignIn`         | Email, phone, passkey and other ways to sign in                          |
| `Link`           | Opens an address, or runs `onPress`                                      |
| `Menu`           | A list of actions that opens from a button                               |
| `Toolbar`        | Icon buttons in a row, the rest under "more"                             |
| `Reactions`      | Emoji with counts, to add one of your own                                |

### Base

| Component    | What it is                                                                                                                                                           |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Text`       | Text in the sizes, weights and colors of the theme                                                                                                                   |
| `FocusArea`  | A part of a page that the remote of an Apple TV can jump to                                                                                                          |
| `Group`      | Joins what is inside it                                                                                                                                              |
| `Notice`     | A short message in a color that says how serious it is                                                                                                               |
| `Overlay`    | The layer under dialogs and sheets, for building your own                                                                                                            |
| `Pressable`  | React Native's `Pressable` with a hover style and a focus ring |
| `ScrollView` | React Native's `ScrollView`, with right-to-left support on the Mac and `automaticallyAdjustKeyboardInsets` on Android too. It stops scrolling while a slider or signature field inside it is dragged, so use it on pages that have one |

### Overlays

| Component                      | What it is                                                                                 |
| ------------------------------ | ------------------------------------------------------------------------------------------ |
| `Dialog`                       | A question or a message in the middle of the screen                                        |
| `Sheet`                        | Content over the bottom of the screen, or in the middle of a wide window. The footer stays |
| `FilterSheet`, `FilterSection` | A sheet of filters with "show" and "clear all"                                             |
| `ContextMenu`                  | Actions on press and hold                                                                  |
| `Hint`                         | A short explanation behind an icon                                                         |
| `SelectionToolbar`             | Bold, italic and so on for selected words                                                  |
| `CommandSearch`                | Type to find an action, with its shortcut                                                  |
| `Tour`                         | Points at parts of the screen, one after the other                                         |
| `WhatIsNew`                    | What changed in this version                                                               |
| `useToast`                     | Shows a short message, with an undo if you pass one                                        |
| `useConfirm`                   | Asks yes or no and waits for the answer                                                    |
| `useActionSheet`               | Asks to pick one of a few actions and waits for the answer                                 |
| `useUnsavedChanges`            | Asks before changes get lost                                                               |

### Choices

| Component        | What it is                                                      |
| ---------------- | --------------------------------------------------------------- |
| `Checkbox`       | On or off, with a line of detail                                |
| `Switch`         | On or off, right away                                           |
| `RadioGroup`     | One of a list                                                   |
| `Segments`       | One of two to five, side by side                                |
| `Chips`          | One or many, in rows that wrap                                  |
| `Slider`         | A number on a line                                              |
| `RangeSlider`    | A lowest and a highest number, with bars for how many there are |
| `StopSlider`     | A slider with named positions                                   |
| `Stepper`        | Minus, number, plus                                             |
| `GuestPicker`    | A stepper for each kind of guest                                |
| `Shares`         | Divides a whole between a few things                            |
| `Ranking`        | Puts things in order                                            |
| `Rating`         | Stars, to give or to show                                       |
| `ScoreScale`     | A number from 0 to 10                                           |
| `AgreementScale` | From "strongly disagree" to "strongly agree"                    |
| `MoodPicker`     | Five faces                                                      |
| `Swatches`       | One color from a list                                           |
| `ColorMixer`     | Mixes a color and checks that text on it can be read            |
| `SizePicker`     | Clothing sizes, with "tell me" for the ones sold out            |
| `VariantGrid`    | Color and size in one table, with how many are left             |
| `SeatMap`        | Seats of a train, a plane or a hall                             |
| `TipPicker`      | A share of the bill, rounded up if wanted                       |
| `LanguagePicker` | Languages in their own names, with a translation                |
| `TextSizePicker` | Three text sizes with a sample                                  |
| `PermissionGrid` | Who may do what                                                 |
| `Consent`        | Several things to agree to, each on its own                     |
| `WishFilter`     | Wanted, not wanted or no matter                                 |

### Fields

| Component                                | What it is                                                             |
| ---------------------------------------- | ---------------------------------------------------------------------- |
| `TextField`                              | One line or several, with a label, a hint and an error                 |
| `PasswordField`                          | Shows and hides the password, and ticks off the rules                  |
| `CodeField`                              | The code from a text message                                           |
| `PinPad`                                 | Number keys for a PIN, with fingerprint or face                        |
| `UsernameField`                          | Says if a name is free and suggests others                             |
| `PhoneField`                             | Country code and number                                                |
| `AddressField`                           | The parts of an address in the order of the country                    |
| `Select`                                 | Opens a list in a sheet, with a search when it is long                 |
| `SearchField`                            | Search with results below                                              |
| `TokenSearch`                            | Search with filters as tags in the field                               |
| `RecentSearches`                         | Earlier searches, to repeat or remove                                  |
| `TagsField`                              | Type a word and make it a tag                                          |
| `MentionField`                           | Suggests people after an @                                             |
| `Composer`                               | Writes and sends a message, with attachments                           |
| `MoneyField`                             | An amount in a currency                                                |
| `AmountPad`                              | A large amount with number keys                                        |
| `ExchangeField`                          | Two currencies that follow each other                                  |
| `UnitField`                              | The same for units, such as kilometres and miles                       |
| `CardField`                              | Number, date and code of a bank card                                   |
| `IbanField`                              | Checks a bank account number while people type                         |
| `CouponField`                            | Puts in a code and takes it out again                                  |
| `FileField`                              | Picks files and shows how far each upload is                           |
| `SignatureField`                         | Signs with a finger, or with a typed name                              |
| `VoiceField`                             | Shows what was heard. The app does the recording and the recognising   |
| `Sentence`, `SentencePick`               | A form that reads as a sentence                                        |
| `CropField`                              | Moves and zooms a photo behind a frame                                 |
| `RichTextField`, `FormatBar`, `RichText` | Writes, styles and shows formatted text. `useRichText` holds the state |

### Content

| Component                 | What it is                                           |
| ------------------------- | ---------------------------------------------------- |
| `Card`                    | A box for anything                                   |
| `ListItem`                | A row with an icon, a title and something at the end |
| `Avatar`, `AvatarGroup`   | A photo or initials, alone or overlapping            |
| `Badge`                   | A count on top of something else                     |
| `Tag`                     | A word in a color                                    |
| `Facts`                   | Names and values                                     |
| `Stats`                   | A few big numbers                                    |
| `Table`                   | Rows and columns that sort                           |
| `StickyTable`             | A wide table whose first column stays                |
| `Checklist`               | Things to tick off                                   |
| `FoldOut`                 | Questions that open to an answer                     |
| `FileTree`                | Folders inside folders                               |
| `Timeline`                | Steps of an order or a request                       |
| `ChangeLog`               | Versions and what changed in them                    |
| `CodeBlock`               | Code with a copy button                              |
| `SwipeRow`                | A row with actions behind it                         |
| `PhotoGrid`               | One large photo and a few small ones                 |
| `LinkPreview`             | Title and picture of a web page                      |
| `PullQuote`               | A sentence set large                                 |
| `Chat`, `Message`         | A conversation, or one bubble of it                  |
| `ChatPoll`                | A vote inside a chat                                 |
| `CommentThread`           | Comments and their answers                           |
| `NotificationList`        | What happened, with a button to mark it all as read  |
| `StoryRow`                | Round photos with a ring for new stories             |
| `ContactCard`             | A person and the ways to reach them                  |
| `Product`                 | Picture, name and price                              |
| `Review`                  | Stars and a few words                                |
| `PlaceCard`               | A map, a name and directions                         |
| `PlanCard`, `PlanCompare` | A price plan, or several beside each other           |
| `Receipt`                 | Lines and a total                                    |
| `Invoice`                 | The same with a number, a status and a way to pay    |
| `BalanceHeader`           | An amount that can be hidden                         |
| `TransactionList`         | Money in and out by day                              |
| `Leaderboard`             | The best few, and the places around you              |
| `BadgeShelf`              | Badges earned and still to earn                      |
| `StampCard`               | Buy nine, get the tenth free                         |
| `Streak`                  | Days in a row                                        |

### Charts

| Component                     | What it is                                    |
| ----------------------------- | --------------------------------------------- |
| `LineChart`                   | Values over time, with one that can be picked |
| `BarChart`                    | One bar for each value                        |
| `CategoryBars`                | Spending by category against a limit          |
| `StackedBars`                 | Bars made of parts                            |
| `SplitBar`                    | One bar made of parts                         |
| `SmallMultiples`              | Many small charts on the same scale           |
| `DotPairs`                    | Before and after for each row                 |
| `GapChart`                    | Plan against what happened                    |
| `Funnel`                      | How many people are left after each step      |
| `ActivityGrid`                | Weeks of training, with a square for each day |
| `PriceHistory`                | How a price changed, up to today              |
| `RatingBreakdown`             | How many gave each number of stars            |
| `Gauge`                       | A value on a dial, with the good part marked  |
| `ScaleBar`                    | A value on a bar cut into bands               |
| `ProgressBar`, `ProgressRing` | How far along something is                    |
| `GoalRings`                   | Up to three goals, one ring each              |
| `StorageBar`                  | What takes up the space                       |

### Dates

| Component                                  | What it is                                               |
| ------------------------------------------ | -------------------------------------------------------- |
| `Calendar`                                 | A month to pick a day or a range from                    |
| `DateField`, `DateRangeField`, `TimeField` | Fields that open a calendar or a clock                   |
| `WhenField`                                | A day and a time, with quick picks                       |
| `BirthDateField`                           | Day, month and year in the order of the locale           |
| `AgeCheck`                                 | Asks for a birth date and answers with old enough or not |
| `TimeSlots`                                | Free times to book                                       |
| `TimeGrid`                                 | Hours and minutes to tap                                 |
| `SentenceTime`                             | A time inside a `Sentence`                               |
| `DayParts`                                 | Morning, noon, afternoon, evening                        |
| `RepeatRule`                               | Every few days, weeks or months, with the next dates     |
| `QuietHours`                               | The hours without notifications                          |
| `OpeningHours`, `OpeningHoursField`        | Shows or edits the hours of a shop                       |
| `DayAgenda`, `WeekView`                    | Events by hour                                           |
| `MonthPlans`                               | A month with dots and the plans of the picked day        |
| `Gantt`                                    | Tasks across weeks                                       |
| `HabitWeek`                                | Seven days to tick for each habit                        |
| `Countdown`                                | Days left until something                                |
| `Clocks`                                   | The time in other places                                 |

### Messages

| Component           | What it is                                                            |
| ------------------- | --------------------------------------------------------------------- |
| `Empty`             | Nothing here yet                                                      |
| `NothingFound`      | No results, with other words to try                                   |
| `ErrorView`         | Something broke, with a code for support                              |
| `LoadFailed`        | One part of a page did not load                                       |
| `Placeholder`       | Gray shapes while something loads                                     |
| `Freshness`         | When this was last updated                                            |
| `OfflineBar`        | No connection                                                         |
| `Outbox`            | Messages that wait for a connection                                   |
| `BackgroundJob`     | A long task that can be paused                                        |
| `Conflict`          | Two versions of the same thing, pick one                              |
| `UndoHistory`       | Steps to go back to                                                   |
| `ListEnd`           | The end of a long list                                                |
| `MessagePage`       | The page the full screen messages are built on                        |
| `SuccessPage`       | It worked, with the details                                           |
| `PaymentFailed`     | What went wrong, and other ways to pay                                |
| `PermissionPrompt`  | Says why before the system asks                                       |
| `PermissionBlocked` | How to turn a permission on again                                     |
| `PlacePrompt`       | Type a place when location is off                                     |
| `SessionEnded`      | Asks to sign in again and says what was kept                          |
| `DeviceList`        | Where the account is signed in                                        |
| `DataChoices`       | A settings page about data. `Consent` is the shorter one, to ask once |
| `TypeToConfirm`     | Type a word to delete for good                                        |
| `StorageFull`       | What to delete to make room                                           |
| `LimitReached`      | All the free ones are used                                            |
| `TryAgainLater`     | Too many tries, with the time left                                    |
| `TrialNotice`       | How long a trial still runs                                           |
| `Maintenance`       | Back at a certain time                                                |
| `UpdateNeeded`      | The version on the phone and the one it needs                         |
| `RatePrompt`        | Stars first, then a review in the store or a note to you              |

### Media

| Component                   | What it is                                          |
| --------------------------- | --------------------------------------------------- |
| `AudioPlayer`, `MiniPlayer` | Plays a track, full size or in a bar                |
| `VideoControls`             | The controls over a video                           |
| `VoiceNote`                 | A recording in a chat, with its speed               |
| `Lyrics`                    | Words that follow the song                          |
| `Episode`                   | A podcast episode with chapters                     |
| `Album`                     | The first five photos of an album                   |
| `TaggedPhoto`               | Notes on points of a photo                          |
| `BeforeAfter`               | Two photos with a handle between them               |
| `LightImage`                | Loads a photo only when asked, for slow connections |
| `ScanFrame`                 | The frame over a camera picture, with a torch       |

### Navigation

| Component                     | What it is                                                                       |
| ----------------------------- | -------------------------------------------------------------------------------- |
| `Header`, `LargeHeader`       | The bar at the top, small or with a large title                                  |
| `SearchHeader`                | A header that is a search field                                                  |
| `SelectionHeader`             | A header while things are selected                                               |
| `ProfileHeader`               | Cover, photo, name and counts                                                    |
| `ScrollHeader`, `ScrollTitle` | A title that moves into the bar on scrolling. `useHeaderScroll` connects the two |
| `TabBar`                      | The main pages, at the bottom or at the side                                     |
| `Tabs`                        | Pages inside a page                                                              |
| `SideMenu`                    | A menu from the edge of the screen                                               |
| `Breadcrumb`                  | The way back up                                                                  |
| `Pager`                       | Page numbers                                                                     |
| `PageDots`                    | Which page of a few                                                              |
| `Steps`                       | Which step of a form                                                             |
| `WelcomeSlides`               | The pages of a first start                                                       |
| `IndexedList`                 | A long list with letters at the side                                             |
| `AccountSwitcher`             | Changes to another account                                                       |
| `KeyboardBar`                 | Walks through the fields of a form from above the keyboard                       |

### Places

| Component                     | What it is                                                  |
| ----------------------------- | ----------------------------------------------------------- |
| `RouteField`                  | From, to and stops between                                  |
| `BoardingPass`, `EventPass`   | Tickets with the code to scan                               |
| `TrainTicket`                 | From, to, times and seat                                    |
| `WalletStack`                 | Cards on top of each other                                  |
| `GiftCard`                    | An amount and a code                                        |
| `Departures`                  | The board of a station                                      |
| `Itinerary`                   | The stops of a day                                          |
| `StayCard`                    | A hotel or a flat, with the door code                       |
| `PropertyCard`                | A home to rent or buy                                       |
| `ParcelMap`                   | Where the parcel is and who brings it                       |
| `DishList`                    | A menu with a counter for each dish                         |
| `FloorPlan`                   | Tables of a restaurant to pick from                         |
| `Panes`                       | A list and its detail, beside each other when there is room |
| `WeatherNow`, `ForecastRange` | The weather by hour and by day                              |
| `DaylightArc`                 | Where the sun is between sunrise and sunset                 |
| `TideChart`                   | High and low water                                          |
| `ZoneOverlap`                 | Hours that suit people in different time zones              |

### Health

| Component        | What it is                                        |
| ---------------- | ------------------------------------------------- |
| `MedicineDay`    | What to take today, to tick off                   |
| `DoseField`      | How many tablets, and at what times of day        |
| `BodyMap`        | Where it hurts and how much                       |
| `BodyMeasures`   | Weight and height in either kind of units         |
| `LabResult`      | A value next to its usual range                   |
| `SleepStages`    | The stages of one night                           |
| `NutritionLabel` | What is in it, by portion                         |
| `SetTable`       | The sets of an exercise, with weights and repeats |

### Sports

| Component    | What it is                                                 |
| ------------ | ---------------------------------------------------------- |
| `MatchScore` | Two teams, the score and who scored                        |
| `Standings`  | The table of a league                                      |
| `Bracket`    | The rounds of a cup                                        |
| `Answer`     | A question with a few answers, for an invitation or a quiz |

### Work

| Component      | What it is                                     |
| -------------- | ---------------------------------------------- |
| `BoardColumn`  | A column of cards that move to other columns   |
| `JobPost`      | A job, to save or to apply for                 |
| `FamilyTree`   | People and their children                      |
| `BookProgress` | The page you are on and what is left           |
| `FaqSearch`    | Questions with a search                        |
| `SavingsGoal`  | How much is saved, and how long the rest takes |
| `SharedCosts`  | Who owes whom                                  |
| `BillSplit`    | Who had what                                   |

### Helpers

| Name                      | What it does                                                          |
| ------------------------- | --------------------------------------------------------------------- |
| `usePlaceStyle`           | The corners for a component of your own inside a `Group`              |
| `useLocale`               | The language tag from the provider                                    |
| `contrast`                | The WCAG contrast of two colors, from 1 to 21                         |
| `cropArea`, `WHOLE_PHOTO` | The pixels to cut out after a `CropField`, and the crop to start with |
| `tipOn`                   | The tip and the total for a bill                                      |
| `isIban`                  | Whether a bank account number has the right length and check digits   |
| `passwordLevel`           | A rough guess of how strong a password is                             |
| `closestTextSize`         | The step of `TextSizePicker` nearest to the text size of the phone    |
| `initials`                | The letters an `Avatar` shows for a name                              |
| `drawings`                | The paths of all icons                                                |

### Watch

| Component           | What it is                                                                         |
| ------------------- | ---------------------------------------------------------------------------------- |
| `WatchScreen`       | A page with a title, the time and a mark that shows how far down it is             |
| `WatchList`         | Joins rows and wide buttons, below a title if there is one                         |
| `WatchRow`          | An icon, a title, a detail and a value. Can be ticked off                          |
| `WatchButton`       | A button as wide as the screen                                                     |
| `WatchIconButton`   | A round button in two sizes                                                        |
| `WatchChoice`       | One of a list, or any number with `several`                                        |
| `WatchToggle`       | On or off, right away                                                              |
| `WatchDialog`       | A question with a round button for yes and one for no                              |
| `WatchMessage`      | Says that something is done or has failed                                          |
| `WatchText`         | Text in sizes for the wrist                                                        |
| `WatchTimer`        | Counts down along the edge of the screen, with a pause and one more minute         |
| `WatchStopwatch`    | Counts up, with laps                                                               |
| `WatchTimePicker`   | A time, set with the crown or a finger                                             |
| `WatchFace`         | A picture of a watch face with hands or digits, up to two rings and a line of text |
| `WatchWorkout`      | Distance, time and heart rate, with buttons to pause and to end                    |
| `WatchRings`        | One to three goals as rings, with a row for each                                   |
| `WatchHeartRate`    | The heart rate now, and a line of how it went                                      |
| `WatchSleep`        | How long a night was, and when each stage of sleep came                            |
| `WatchMedicine`     | Asks whether a medicine is taken, or to ask again later                            |
| `WatchBreathing`    | Counts along with slow breaths                                                     |
| `WatchStepper`      | One amount on the whole screen, set with the crown or two buttons                  |
| `WatchKeypad`       | Number keys for a short code                                                       |
| `WatchNotification` | Something that wants an answer, with quick answers below                           |
| `WatchReplies`      | Whole answers to a message, and a button to speak one                              |
| `WatchCall`         | Answers or declines a call, then mutes and ends it                                 |
| `WatchPlayer`       | Play, pause and skip, with the volume on the crown                                 |
| `WatchTasks`        | Things to do or to buy, with how many are done                                     |
| `WatchCalendar`     | What is on now or next, and the rest of today                                      |
| `WatchHome`         | The lights at home, and the heating with a dial for the crown                      |
| `WatchDirections`   | The next turn, how far it is and when you arrive                                   |
| `WatchDeparture`    | How long until the next train, and the later ones                                  |
| `WatchTicket`       | A code to scan, in black on white                                                  |
| `WatchPay`          | Asks before money leaves                                                           |
| `WatchWeather`      | The weather now and in the next hours                                              |
| `WatchFrame`        | A watch on a phone or a web page                                                   |
| `useWatchShape`     | The size of the screen, and whether it is round                                    |

## License

MIT
