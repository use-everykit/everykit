import { type FC } from 'react';

import { ORDER_SCREEN, ROUTER_LAYOUT } from '@/catalog';
import { Bullets, Code, Guide, Prose, Section, Step } from '@/components';

const FOLDERS = `
bakery/
  shared/       screens and logic that every app uses
  apps/
    mobile/     Expo: Android, iPhone, iPad, the web, Windows and Linux
    tv/         Expo with React Native tvOS: Android TV and Apple TV
    watch/      Expo: Wear OS
    mac/        React Native macOS
`;

const NewProjectScreen: FC = () => (
  <Guide path="/guides/new-project">
    <Section title="Before you start">
      <Bullets
        items={[
          'Every project needs [Node.js](https://nodejs.org) 22.13 or later.',
          'Android phones, TVs and watches need [Android Studio](https://developer.android.com/studio), which brings the Android SDK and the emulators.',
          'Apps for iPhone, iPad, Apple TV and the Mac can be built only on a Mac, with Xcode and [CocoaPods](https://cocoapods.org).',
          'The web needs no more than a browser, and Windows and Linux apps no more than Node.js.',
        ]}
      />
    </Section>
    <Section title="Android, iPhone and the web">
      <Prose>
        One Expo project covers all three. The steps below make a small screen where someone orders
        bread.
      </Prose>
      <Step number={1} title="Create the project">
        <Code title="Terminal">
          {`
npx create-expo-app@latest bakery
cd bakery
npm run reset-project
`}
        </Code>
        <Prose>
          The last command removes the example screens of Expo, so that you start with an empty
          `src/app` folder. It asks whether to keep them in a folder beside it.
        </Prose>
      </Step>
      <Step number={2} title="Add Everykit">
        <Code title="Terminal">
          npx expo install @everykit/ui react-native-svg react-native-safe-area-context
        </Code>
      </Step>
      <Step number={3} title="Put the provider around the app">
        <Code title="src/app/_layout.tsx">{ROUTER_LAYOUT}</Code>
        <Prose>
          Everykit draws components, not the page behind them. `Pages` gives that page the `canvas`
          color of the theme, which is dark when the device is. Change `brand` to a color of yours,
          and see [Themes](/guides/themes) for what follows from it.
        </Prose>
      </Step>
      <Step number={4} title="Draw the first screen">
        <Code title="src/app/index.tsx">{`${ORDER_SCREEN}\nexport { OrderScreen as default };`}</Code>
      </Step>
      <Step number={5} title="Run it">
        <Code title="Terminal">
          {`
npx expo run:android
npx expo run:ios
npx expo start --web
`}
        </Code>
        <Prose>
          Run the line for the platform you want. The first two build the app and open it in an
          emulator or on a connected phone, which takes a few minutes the first time. For a quick
          look without a build, run `npx expo start` and scan the code with Expo Go. What Expo Go
          leaves out is on [the page for iPhone](/platforms/ios).
        </Prose>
      </Step>
    </Section>
    <Section title="TVs">
      <Prose>
        Android TV runs the phone app as it is, after a small change to its manifest. Apple TV needs
        React Native tvOS in place of React Native, and that version builds for Android TV as well.
        If you want both, make one TV project from [the page for Apple TV](/platforms/apple-tv). For
        Android TV alone, follow [its own page](/platforms/android-tv).
      </Prose>
    </Section>
    <Section title="Watches">
      <Prose>
        A Wear OS app is an Android app with one more line in its manifest and pages made for a
        round screen. [The page for Wear OS](/platforms/wear-os) builds one from an empty folder.
      </Prose>
    </Section>
    <Section title="Windows and Linux">
      <Prose>
        Electron turns the web version of the same project into a desktop app, with an installer for
        each system. [The page for Windows and Linux](/platforms/windows-and-linux) has the steps.
      </Prose>
    </Section>
    <Section title="Mac">
      <Prose>
        Electron works on the Mac too, from the same project. For a native Mac app, Expo has no
        support, so that project starts with the React Native command line and adds React Native
        macOS. [The page for the Mac](/platforms/mac) helps you choose and has the steps.
      </Prose>
    </Section>
    <Section title="One codebase for all of them">
      <Prose>
        Phones, TVs, watches and native Mac apps each need a React Native version or a manifest of
        their own. Give each its own app folder, and keep the screens and the logic in one that all
        of them import:
      </Prose>
      <Code title="Folders">{FOLDERS}</Code>
      <Prose>
        Install packages inside each app and keep the apps out of npm workspaces, because a
        workspace would try to share one React Native between them. Metro has to know about the
        shared folder through `watchFolders`. The [gallery of
        Everykit](https://github.com/use-everykit/everykit/tree/main/apps/gallery) is built this way
        and has all the files to copy from.
      </Prose>
      <Prose>
        In shared code, [isWatch](/helpers/is-watch) and [isAppleTv](/helpers/is-apple-tv) tell
        where the app runs.
      </Prose>
    </Section>
  </Guide>
);

export { NewProjectScreen as default };
