import { type FC } from 'react';

import { Bullets, Code, Guide, Prose, Section, Step } from '@/components';

const AndroidScreen: FC = () => (
  <Guide path="/platforms/android">
    <Section title="Start a new app">
      <Step number={1} title="Get Android Studio">
        <Prose>
          Install [Android Studio](https://developer.android.com/studio) and make a phone under
          Device Manager, or connect a real one with USB debugging turned on.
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
      </Step>
      <Step number={3} title="Add the provider and a screen">
        <Prose>
          Copy the two files from [New project](/guides/new-project), which are the same for every
          platform.
        </Prose>
      </Step>
      <Step number={4} title="Run it">
        <Code title="Terminal">npx expo run:android</Code>
      </Step>
    </Section>
    <Section title="Add it to an app you have">
      <Prose>
        Everykit has no native Android code of its own, so all of it runs in Expo Go and in any
        build that has these packages:
      </Prose>
      <Code title="Terminal">
        npx expo install @everykit/ui react-native-svg react-native-safe-area-context
      </Code>
      <Prose>
        Without Expo, use `npm install` with the same names and run `npx react-native run-android`.
        [Existing app](/guides/existing-app) has the rest of the steps.
      </Prose>
    </Section>
    <Section title="Phones, tablets and foldables">
      <Bullets
        items={[
          'Headers, tab bars and sheets keep clear of the camera and of the system bars.',
          'A sheet opens from the bottom on a phone and in the middle of a wide window.',
          'Tables, tickets and cards put their parts below each other when there is not enough room beside each other. They go by their own width, so this also works in a split screen.',
          '[TabBar](/navigation/tab-bar) with `placement="side"` suits a tablet or a phone in landscape.',
        ]}
      />
    </Section>
    <Section title="The back button">
      <Prose>
        The back button and the back gesture close whatever is open on top: a dialog, a sheet, a
        menu or a tour. After that they go back a page, which your router does.
      </Prose>
    </Section>
    <Section title="Large text">
      <Prose>
        Android lets people make text up to twice as large. Every component was looked at with that
        setting on a screen 393 points wide. Do the same with your own screens:
      </Prose>
      <Code title="Terminal">adb shell settings put system font_scale 2.0</Code>
    </Section>
    <Section title="Keyboard">
      <Prose>
        [ScrollView](/base/scroll-view) from Everykit knows `automaticallyAdjustKeyboardInsets` on
        Android as well. React Native has that prop for iOS only. With it, a page scrolls the field
        in use above the keyboard.
      </Prose>
    </Section>
    <Section title="Other Android devices">
      <Prose>
        The same app runs on [Android TV](/platforms/android-tv). A watch needs a build of its own,
        see [Wear OS](/platforms/wear-os).
      </Prose>
    </Section>
  </Guide>
);

export { AndroidScreen as default };
