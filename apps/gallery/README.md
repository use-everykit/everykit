# Everykit gallery

One app that shows every component, on every platform.

| Platform | Command | Notes |
| --- | --- | --- |
| Android phones and tablets, Wear OS, Android TV | `npm run android` | Runs on the device or emulator that is connected. |
| iPhone and iPad | `npm run ios` | |
| Web | `npm run web` | `npm run web:build` writes the pages to `dist`. |
| Windows, Linux, Mac with Electron | `npm run desktop` | Needs `npm run desktop:setup` once. |
| Mac, native | `npm run mac` | Needs `npm run mac:setup` once. |
| Apple TV | `npm run apple-tv` | Needs `npm run apple-tv:setup` once. |

Run `npm install && npm run build` at the root of the repository first.

## Windows, Linux and Mac with Electron

`desktop` shows the web version of the gallery in a window of its own.

```sh
npm run desktop:setup
npm run desktop
```

This writes the pages first and then opens them. To see changes at once, run `npm run web` and, in a second terminal, `npm run desktop:dev`.

`npm run desktop:windows`, `desktop:linux` and `desktop:mac` write the installers to `desktop/dist`. A Mac can write all three. They have no certificate, so Windows warns before it installs one.

`npm run desktop:test` starts the app and opens every page in it. It needs the pages, from `npm run desktop:pages`. GitHub runs the same tests on all three systems.

## Native Mac and Apple TV

You need Xcode and CocoaPods, and for the Apple TV also the tvOS platform, from the settings of Xcode under Components.

```sh
npm run apple-tv:setup
npm run apple-tv:start
```

Then run `npm run apple-tv` in a second terminal. The Mac works the same way, with `mac` in place of `apple-tv`. Both use port 8081, as Expo does, so stop one before you start another.

Metro reads the library from `packages/ui/build` here. After a change in the library, run `npm run build` at the root and restart Metro.

A development build is several times slower than what people get. `npm run apple-tv:release` shows the real speed, and needs no Metro.

## Folders

| Path | Holds |
| --- | --- |
| `src/app` | The pages, one file per route. |
| `src/components`, `src/i18n`, `src/theme`, `src/watch` | What the pages are made of. |
| `src/withoutExpo` | How the app starts on the Mac and the Apple TV, where Expo does not run: its first screen, a small router and the Metro settings. |
| `fonts` | The fonts for those two. The other platforms get theirs from npm. |
| `desktop` | The Electron app, in TypeScript, with a `package.json` of its own. |
| `mac`, `apple-tv` | The Xcode projects, each with a `package.json` of its own. |

`mac` uses [React Native macOS](https://github.com/microsoft/react-native-macos) and `apple-tv` uses [React Native tvOS](https://github.com/react-native-tvos/react-native-tvos). An app can hold only one React Native, so these two are not npm workspaces and have a `node_modules` of their own. The pages are the same files everywhere.
