import { type FC } from 'react';

import { Bullets, Code, Guide, Prose, Section, Step } from '@/components';

const BANNER = `
{
  "expo": {
    "plugins": [
      "expo-router",
      [
        "@react-native-tvos/config-tv",
        { "androidTVBanner": "./assets/images/tv-banner.png" }
      ]
    ]
  }
}
`;

const MANIFEST = `
<uses-feature android:name="android.software.leanback" android:required="false" />
<uses-feature android:name="android.hardware.touchscreen" android:required="false" />

<application android:banner="@drawable/tv_banner">
  <activity android:name=".MainActivity">
    <intent-filter>
      <action android:name="android.intent.action.MAIN" />
      <category android:name="android.intent.category.LAUNCHER" />
      <category android:name="android.intent.category.LEANBACK_LAUNCHER" />
    </intent-filter>
  </activity>
</application>
`;

const FOCUS = `
<View style={{ flexDirection: 'row' }}>
  <FocusArea style={{ width: 272 }}>{links}</FocusArea>
  <FocusArea style={{ flex: 1 }}>{page}</FocusArea>
</View>
`;

const AndroidTvScreen: FC = () => (
  <Guide path="/platforms/android-tv">
    <Section title="Start a new app">
      <Prose>
        These steps make one app for Android phones and for TVs. If you want an Apple TV app as
        well, start from [its page](/platforms/apple-tv), because it needs another React Native.
      </Prose>
      <Step number={1} title="Get a TV">
        <Prose>
          In [Android Studio](https://developer.android.com/studio), open Device Manager and make a
          virtual Android TV or Google TV.
        </Prose>
      </Step>
      <Step number={2} title="Create the project">
        <Code title="Terminal">
          {`
npx create-expo-app@latest bakery
cd bakery
npm run reset-project
npx expo install @everykit/ui react-native-svg react-native-safe-area-context
`}
        </Code>
        <Prose>
          Copy the provider and the first screen from [New project](/guides/new-project).
        </Prose>
      </Step>
      <Step number={3} title="Prepare it for TVs">
        <Code title="Terminal">
          {`
npx expo install @react-native-tvos/config-tv -- --dev
EXPO_TV=1 npx expo prebuild --platform android --clean
`}
        </Code>
        <Prose>
          The plugin adds the app to the home screen of a TV and marks the touch screen as not
          required. `--clean` makes the `android` folder new, so anything you changed there by hand
          is lost.
        </Prose>
      </Step>
      <Step number={4} title="Run it">
        <Prose>Start the virtual TV first, then run:</Prose>
        <Code title="Terminal">npx expo run:android</Code>
      </Step>
      <Step number={5} title="Add a banner">
        <Prose>
          The home screen of a TV shows a wide picture in place of the icon, and the Play Store asks
          for one. Make a PNG of 320 by 180 pixels, name it in `app.json`, and repeat the last two
          steps.
        </Prose>
        <Code title="app.json">{BANNER}</Code>
      </Step>
    </Section>
    <Section title="Add TVs to an app you have">
      <Prose>
        An Android TV runs the same app as a phone, so there is nothing to change in your code. With
        Expo, take the steps above from number 3 on. If you keep the `android` folder in git, or use
        no Expo, add this to the manifest yourself:
      </Prose>
      <Code title="AndroidManifest.xml">{MANIFEST}</Code>
      <Prose>
        Then go through every page with the arrows of the remote. Buttons from Everykit take the
        focus by themselves. Buttons of your own need [Pressable](/base/pressable).
      </Prose>
    </Section>
    <Section title="The remote">
      <Bullets
        items={[
          'A ring shows which part has the focus.',
          'The arrows move the focus, and move a slider while it has the ring.',
          'The back key closes dialogs, sheets and menus.',
          'A dialog takes the focus when it opens and gives it back when it closes.',
        ]}
      />
    </Section>
    <Section title="Parts beside each other">
      <Prose>
        If your app also runs on an Apple TV, put a [FocusArea](/base/focus-area) around the menu at
        the side and one around the page. An Android TV finds the way without it, and draws a plain
        `View`.
      </Prose>
      <Code title="Layout.tsx">{FOCUS}</Code>
    </Section>
    <Section title="Your own components">
      <Prose>
        Use [Pressable](/base/pressable) from Everykit for the ring. Several [hooks and
        helpers](/helpers) handle the first focus, the keys of the remote and the room that a ring
        needs.
      </Prose>
    </Section>
    <Section title="Known limit">
      <Prose>The arrows do not move a slider inside a dialog or a sheet.</Prose>
    </Section>
  </Guide>
);

export { AndroidTvScreen as default };
