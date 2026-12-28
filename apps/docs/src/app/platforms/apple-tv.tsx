import { type FC } from 'react';

import { Bullets, Code, Guide, Prose, Section, Step } from '@/components';

const PACKAGE = `
{
  "dependencies": {
    "react-native": "npm:react-native-tvos@0.88.2-0"
  },
  "overrides": {
    "react-native": "npm:react-native-tvos@0.88.2-0"
  }
}
`;

const PLIST = `
<key>EverykitEnlargesWindow</key>
<false/>
`;

const FOCUS = `
<View style={{ flexDirection: 'row' }}>
  <FocusArea style={{ width: 272 }}>{links}</FocusArea>
  <FocusArea style={{ flex: 1 }}>{page}</FocusArea>
</View>
`;

const AppleTvScreen: FC = () => (
  <Guide path="/platforms/apple-tv">
    <Section title="Start a new app">
      <Prose>
        An Apple TV needs [React Native
        tvOS](https://github.com/react-native-tvos/react-native-tvos) in place of React Native. It
        builds for Android TV too, so one project covers both.
      </Prose>
      <Step number={1} title="Get Xcode with tvOS">
        <Prose>
          You need a Mac with Xcode and [CocoaPods](https://cocoapods.org). In the settings of
          Xcode, under Components, add tvOS.
        </Prose>
      </Step>
      <Step number={2} title="Create the project">
        <Code title="Terminal">
          {`
npx create-expo-app@latest bakery-tv
cd bakery-tv
npm run reset-project
`}
        </Code>
      </Step>
      <Step number={3} title="Change React Native">
        <Prose>
          In `package.json`, replace the line of `react-native` and add `overrides`. The first two
          numbers have to match the version that was there. This one is for Expo SDK 58.
        </Prose>
        <Code title="package.json">{PACKAGE}</Code>
        <Code title="Terminal">
          {`
rm -rf node_modules package-lock.json
npm install
`}
        </Code>
        <Prose>
          Do not leave out `overrides`. Without it, npm installs the usual React Native beside the
          one for TVs, and the app stops as soon as it opens.
        </Prose>
      </Step>
      <Step number={4} title="Add Everykit and the TV plugin">
        <Code title="Terminal">
          {`
npx expo install @everykit/ui react-native-svg react-native-safe-area-context
npx expo install @react-native-tvos/config-tv -- --dev
`}
        </Code>
        <Prose>
          Copy the provider and the first screen from [New project](/guides/new-project).
        </Prose>
      </Step>
      <Step number={5} title="Run it">
        <Code title="Terminal">
          {`
EXPO_TV=1 npx expo prebuild --clean
EXPO_TV=1 npx expo run:ios
EXPO_TV=1 npx expo run:android
`}
        </Code>
        <Prose>
          `run:ios` opens the Apple TV simulator and `run:android` an Android TV. The native part of
          Everykit is in the build and starts by itself.
        </Prose>
        <Prose>
          The header of Expo Router is tall on an Apple TV. Pass `headerShown: false` in
          `screenOptions` to have the whole screen for the page.
        </Prose>
      </Step>
    </Section>
    <Section title="Add an Apple TV to an app you have">
      <Prose>
        One project can hold only one React Native, so make the TV app beside your phone app with
        the steps above. Both can import the same screens. [One codebase for all of
        them](/guides/new-project) shows the folders.
      </Prose>
      <Bullets
        items={[
          'Check every package that has native code. Many have no version for tvOS, and Expo leaves those out of the build with a note.',
          'If your app is only for TVs, change React Native in the project you have, as in step 3.',
          'An app without Expo changes `react-native` in the same way, and sets `platform :tvos` in its `Podfile`.',
        ]}
      />
    </Section>
    <Section title="Sizes">
      <Prose>
        The screen of an Apple TV is 1920 points wide, and 960 on an Android TV. Everykit shows
        everything twice as large, so that one layout suits both. If your app is already drawn for
        1920 points, turn that off:
      </Prose>
      <Code title="Info.plist">{PLIST}</Code>
    </Section>
    <Section title="Scrolling with the remote">
      <Prose>
        By itself, an Apple TV does not move when no button is near. With Everykit the remote
        scrolls through a page without buttons, and stops at every row.
      </Prose>
    </Section>
    <Section title="Parts beside each other">
      <Prose>
        The remote only looks straight ahead. From the last link of a menu at the side it would not
        find the page. Put a [FocusArea](/base/focus-area) around each part that lies beside
        another.
      </Prose>
      <Code title="Layout.tsx">{FOCUS}</Code>
    </Section>
    <Section title="Your own components">
      <Bullets
        items={[
          '[Pressable](/base/pressable) gets the same ring as the other components.',
          '[FirstFocus](/base/first-focus) decides where the remote starts on a page.',
          '[isAppleTv](/helpers/is-apple-tv) tells an Apple TV from the other platforms.',
        ]}
      />
    </Section>
    <Section title="Known limit">
      <Prose>
        The keyboard of an Apple TV has no key for a new line, not even in a long text field.
      </Prose>
    </Section>
  </Guide>
);

export { AppleTvScreen as default };
