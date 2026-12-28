import { type FC } from 'react';

import { Bullets, Code, Guide, Prose, Section, Step } from '@/components';

const IosScreen: FC = () => (
  <Guide path="/platforms/ios">
    <Section title="Start a new app">
      <Step number={1} title="Get Xcode">
        <Prose>
          iPhone apps can be built only on a Mac. Install Xcode from the App Store, open it once so
          that it adds the iOS simulator, and install [CocoaPods](https://cocoapods.org).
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
        <Code title="Terminal">npx expo run:ios</Code>
        <Prose>
          Add `--device` to pick a connected iPhone. Xcode then asks for your Apple account, which
          can be a free one.
        </Prose>
      </Step>
    </Section>
    <Section title="Add it to an app you have">
      <Code title="Terminal">
        {`
npx expo install @everykit/ui react-native-svg react-native-safe-area-context
npx expo run:ios
`}
      </Code>
      <Prose>
        Without Expo, use `npm install` with the same names. With CocoaPods, run `npx pod-install`
        next. With Swift packages, `npx react-native run-ios` finds the native part by itself.
        [Existing app](/guides/existing-app) has the rest of the steps.
      </Prose>
    </Section>
    <Section title="Swipes to go back">
      <Prose>
        Since iOS 26 a swipe to the right goes back from anywhere on the page, not only from its
        edge. Someone who drags a slider would leave the page by accident. A small native part of
        Everykit stops the swipe on sliders, charts, signatures and everything else that is dragged
        sideways. It starts by itself.
      </Prose>
      <Prose>
        Expo Go does not contain that part. All components show there, but try the ones that are
        dragged in a build of your own.
      </Prose>
    </Section>
    <Section title="iPad">
      <Bullets
        items={[
          'Sheets open in the middle of a wide window.',
          'Buttons and rows get the hover effect of the system under a pointer.',
          'Components follow the width of the window, also when two apps share the screen.',
          '[Panes](/places/panes) shows a list and its detail beside each other when there is room.',
        ]}
      />
    </Section>
    <Section title="Digits and dates">
      <Prose>
        The JavaScript engine of iOS ignores a choice of digits in `Intl`. Use
        [numberFormatter](/helpers/number-formatter) and [dateFormatter](/helpers/date-formatter),
        which write both 123 and ١٢٣. More about that under [Languages](/guides/languages).
      </Prose>
    </Section>
  </Guide>
);

export { IosScreen as default };
