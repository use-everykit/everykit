<div align="center">

<img src=".github/images/logo.svg" alt="Everykit logo" width="96" height="96">

# Everykit

<img src=".github/images/platforms.jpg" alt="Everykit, a React Native and Expo UI library, running on Apple TV, Android TV, the web, a Mac, a watch, an iPhone, an Android phone and an iPad" width="100%">

**The React Native UI library for every screen: 307 components and 348 icons for Expo and React Native apps on Android, iOS, the web, Windows, Linux, Mac, TVs and watches.**

**[📚 Documentation](https://use-everykit.github.io/everykit/)** &nbsp; [🚀 Quick start](#-quick-start) &nbsp; [📱 Platforms](#-platforms) &nbsp; [🧩 Components](#-components) &nbsp; [🎨 Themes](#-themes) &nbsp; [🌍 Languages](#-languages) &nbsp; [❓ Questions](#-questions)

[![npm version](https://img.shields.io/npm/v/@everykit/ui?color=4a1942)](https://www.npmjs.com/package/@everykit/ui) [![MIT license](https://img.shields.io/npm/l/@everykit/ui?color=4a1942)](LICENSE)

</div>

## 👋 What is Everykit?

Everykit (`@everykit/ui`) is an open source UI library for React Native and Expo. You write a screen once in TypeScript, and the same code runs on phones, tablets, the web, computers, TVs and watches.

It covers more than buttons and text fields. There are calendars, charts, chats, boarding passes, seat maps, audio players, invoices and whole pages for when something goes wrong.

<img src=".github/images/tour.gif" alt="A tour of Everykit: the platforms it runs on, a screen in code, the components, themes and icons" width="100%">

## ✨ What you get

- 🧩 **307 components**, from a `Button` to a `Gantt` chart
- 🖼️ **348 icons** as line, tint and solid, drawn for this library
- 📱 **One code base** for Android, iOS, web, Windows, Linux, macOS, Android TV, Apple TV and Wear OS
- 🌗 **Light and dark mode**, which follow the device or your own switch
- 🎨 **21 themes**, or your own from one brand color, and you can change every color
- 🌍 **Right to left** with Arabic included, along with its digits and month names
- ♿ **Screen reader names, focus rings and large text** in every component
- 🔒 **Strict TypeScript types** for every prop
- ⚡ **Works with and without Expo**

## 📱 Platforms

| Platform            | Runs with                      | What the library takes care of                                   |
| ------------------- | ------------------------------ | ---------------------------------------------------------------- |
| 🤖 **Android**      | Expo or React Native           | Phones and tablets, large text, the back button                  |
| 🍎 **iPhone, iPad** | Expo or React Native           | Swiping back does not start while someone drags a slider         |
| 🌐 **Web**          | Expo or React Native Web       | Mouse, keyboard, focus rings and pages rendered ahead for search |
| 🪟 **Windows**      | Electron                       | The web version in an app, with scroll bars in your colors       |
| 🐧 **Linux**        | Electron                       | The same app as an AppImage or a `.deb` package                  |
| 💻 **Mac**          | React Native macOS or Electron | A native app with VoiceOver, or the same app as on Windows       |
| 📺 **Android TV**   | Expo or React Native           | The remote, with a ring that shows where it is                   |
| 🍏 **Apple TV**     | React Native tvOS              | The remote, scrolling, and everything in a size for the sofa     |
| ⌚ **Wear OS**      | Expo or React Native           | 36 watch parts for round and square screens, with the crown      |

The library was tested on emulators, simulators, an Android phone, a Mac, Windows and Linux. It has not been on a real iPhone, TV or watch yet. If you try it on one, [tell us how it went](https://github.com/use-everykit/everykit/issues).

## 🚀 Quick start

Add the library to an Expo app:

```sh
npx expo install @everykit/ui react-native-svg react-native-safe-area-context
```

Or to a React Native app without Expo:

```sh
npm install @everykit/ui react-native-svg react-native-safe-area-context
npx pod-install
```

Put `EverykitProvider` around your app and use any component inside it:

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

export { App as default };
```

📖 The [documentation](https://use-everykit.github.io/everykit/) has a guide for new projects and one for apps you already have.

## 🧩 Components

<img src=".github/images/components.jpg" alt="React Native components from Everykit: a leaderboard, avatars, an invoice, a table, a poll, a chat and a change log" width="100%">

| Subject           | Some of what is in it                                                             |
| ----------------- | --------------------------------------------------------------------------------- |
| 👆 **Actions**    | Button, split button, hold button, menu, toolbar, reactions, sign in              |
| 🎚️ **Choices**    | Checkbox, switch, radio group, chips, slider, rating, seat map, color mixer       |
| ⌨️ **Fields**     | Text, password, phone, card, IBAN, one-time code, signature, file and search      |
| 📅 **Dates**      | Calendar, date and time fields, week view, agenda, Gantt chart, opening hours     |
| 🗂️ **Content**    | Card, list, table, timeline, chat, comments, invoice, receipt, plans, code        |
| 🧭 **Navigation** | Tab bar, tabs, header, side menu, pager, steps, breadcrumb, welcome slides        |
| 🪟 **Overlays**   | Dialog, bottom sheet, action sheet, toast, context menu, tour, command search     |
| 💬 **Messages**   | Empty, offline, loading, payment failed, permission, success, undo history        |
| 📊 **Charts**     | Line, bar, stacked bar, funnel, gauge, goal rings, progress, activity grid        |
| 🎧 **Media**      | Audio player, video controls, voice note, lyrics, album, before and after         |
| ✈️ **Places**     | Boarding pass, train ticket, weather, departures, itinerary, floor plan, wallet   |
| ❤️ **Health**     | Sleep, medicine, lab result, body map, nutrition label, workout sets              |
| 🏆 **Sports**     | Match score, standings, bracket, quiz answer                                      |
| 💼 **Work**       | Board, savings goal, shared costs, bill split, family tree, job post              |
| ⌚ **Watch**      | Workout, timer, player, call, payment, replies, heart rate, watch face            |

## 🌗 Light and dark

Every component has both. Only the watch parts are always dark, as watches are. Pass `scheme="system"` to follow the device, or `light` or `dark` to decide yourself.

<img src=".github/images/light-and-dark.jpg" alt="All Everykit components side by side in dark mode and light mode" width="100%">

## 🎨 Themes

21 themes are ready to use, each in light and dark. They go from `aubergine`, `cobalt` and `jade` to `mono`, which is plain black and white:

```tsx
<EverykitProvider theme={themes.cobalt}>
```

For your own, one brand color is enough. You can also change any color, for light and for dark. When you change the color of a button, the text on it changes too if it would be hard to read:

```tsx
const bakery = createTheme({ brand: '#0b4a5c' });

const shop = extendTheme(themes.cobalt, {
  light: { primary: '#0a58ff', canvas: '#fafcff' },
  dark: { primary: '#7fb0ff' },
});
```

🎛️ The [theme maker](https://use-everykit.github.io/everykit/guides/theme-maker) lets you mix the colors in the browser and writes this code for you.

<img src=".github/images/themes.jpg" alt="The 21 themes of Everykit in light and dark, from aubergine to black and white" width="100%">

## 🖼️ Icons

```tsx
<Icon name="cart" />
<Icon name="heart" variant="solid" color="bad" />
<Icon name="user" variant="tint" mark="plus" label="Invite" />
```

<img src=".github/images/icons.jpg" alt="348 icons for React Native and Expo" width="100%">

## 🌍 Languages

Dates, numbers and money follow the `locale` you pass. Arabic comes with the library, and the whole layout turns around with `direction="rtl"`. You choose between ١٢٣ and 123, and between كانون الثاني, يناير and جانفي.

<img src=".github/images/right-to-left.jpg" alt="The same React Native screen in English and in Arabic, from right to left" width="100%">

## 👀 See it run

🎪 The gallery is an app with every component on every platform:

```sh
git clone https://github.com/use-everykit/everykit.git
cd everykit
npm install
npm run gallery
```

Press `a` for Android, `i` for iOS or `w` for the web. The [gallery README](apps/gallery/README.md) describes Windows, Linux, the Mac and the Apple TV.

📚 The [documentation](https://use-everykit.github.io/everykit/) is a website made with the library itself. It has an example for every component, and a guide for each platform. To run it on your computer:

```sh
npm run docs
```

## ❓ Questions

### 🧪 Does it work with Expo Go?

Yes, apart from one small native part for iPhones that keeps a swipe on a slider from going back a page. It is in every build of your own.

### 🧱 Can I add it to an app I already have?

Yes. Put `EverykitProvider` around the app and replace one screen at a time. It does not get in the way of your navigation or of other libraries.

### 🌐 Can I use it for a website?

Yes, with Expo for web or React Native Web. The documentation is a static website built that way.

### 🪟 Can I build Windows and Linux apps?

Yes, with [Electron](https://use-everykit.github.io/everykit/platforms/windows-and-linux). It puts the web version of your app in a window and makes an installer for each system. React Native Windows is not supported yet.

### 💻 Native Mac app or Electron?

Both work. Electron stays in your Expo project and covers Windows and Linux too. React Native macOS makes a smaller, native app, but needs a project of its own. [The Mac page](https://use-everykit.github.io/everykit/platforms/mac) compares them.

### 📌 Which versions does it need?

React 19 or later, and `react-native-svg` 15 and `react-native-safe-area-context` 5 or later.

### 💸 What does it cost?

Nothing. It has the MIT license, for commercial apps too.

## 🗺️ What is in this repository

- 📦 [`packages/ui`](packages/ui/README.md): the library
- 🎪 [`apps/gallery`](apps/gallery/README.md): the app that shows every component
- 📚 [`apps/docs`](apps/docs/README.md): the documentation
- 🧹 `packages/eslint-config` and `packages/typescript-config`: the rules they share

## 🤝 Contributing

Found a bug, or missing a component? [Open an issue](https://github.com/use-everykit/everykit/issues). [CONTRIBUTING.md](CONTRIBUTING.md) describes how the code is laid out.

⭐ If Everykit helps you, a star helps other people find it.

## 📄 License

[MIT](LICENSE)
