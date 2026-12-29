import { type FC } from 'react';

import { APP, ROUTER_LAYOUT } from '@/catalog';
import { Bullets, Code, Guide, Prose, Section, Step } from '@/components';

const THEME = `
import { createTheme } from '@everykit/ui';

const theme = createTheme({
  brand: '#0b5d5e',
  accent: '#f2b134',
  corners: { outer: 12, joined: 3 },
  fonts: { regular: 'Inter_400Regular', semibold: 'Inter_600SemiBold' },
});
`;

const OWN_PART = `
import { type FC } from 'react';
import { View } from 'react-native';

import { Text, useTheme } from '@everykit/ui';

const Notice: FC = () => {
  const { colors, corners } = useTheme();

  return (
    <View style={{ padding: 16, borderRadius: corners.outer, backgroundColor: colors.tint }}>
      <Text color="onTint">We are closed on Monday.</Text>
    </View>
  );
};
`;

const ExistingAppScreen: FC = () => (
  <Guide path="/guides/existing-app">
    <Section title="Check your versions">
      <Prose>
        Everykit needs React 19 or later. Look at `react` in your `package.json`. If it is older,
        update Expo or React Native first, and check that your app still runs before you go on.
      </Prose>
      <Code title="Terminal">npm ls react react-native</Code>
    </Section>
    <Section title="An app with Expo">
      <Step number={1} title="Install the packages">
        <Code title="Terminal">
          npx expo install @everykit/ui react-native-svg react-native-safe-area-context
        </Code>
      </Step>
      <Step number={2} title="Put the provider around the app">
        <Prose>With Expo Router, that is the layout at the top:</Prose>
        <Code title="src/app/_layout.tsx">{ROUTER_LAYOUT}</Code>
        <Prose>
          Everykit draws components, not the page behind them. `Pages` gives that page the `canvas`
          color of the theme, which is dark when the device is. If you have other providers there,
          such as one for data or for the signed-in person, put Everykit inside them. Dialogs and
          sheets can then read them on every platform.
        </Prose>
      </Step>
      <Step number={3} title="Build the app again">
        <Code title="Terminal">
          {`
npx expo run:ios
npx expo run:android
`}
        </Code>
        <Prose>
          The build adds the native part for iPhones. If you keep the `ios` folder in git, run `npx
          pod-install` before it.
        </Prose>
      </Step>
    </Section>
    <Section title="An app without Expo">
      <Step number={1} title="Install the packages">
        <Code title="Terminal">
          npm install @everykit/ui react-native-svg react-native-safe-area-context
        </Code>
      </Step>
      <Step number={2} title="Link the native part for iOS">
        <Prose>
          An app with CocoaPods needs `npx pod-install`. An app with Swift packages, which is what
          React Native 0.89 creates, needs nothing: `npx react-native run-ios` finds the package.
          Android links by itself in both.
        </Prose>
      </Step>
      <Step number={3} title="Put the provider around the app">
        <Prose>
          `SafeAreaProvider` goes on the outside. Expo Router brings its own, other apps have to add
          it. Your navigation stays as it is, whichever library it comes from, in the place of
          `OrderScreen` here.
        </Prose>
        <Code title="App.tsx">{APP}</Code>
      </Step>
    </Section>
    <Section title="Move one screen at a time">
      <Prose>
        Everykit changes nothing outside its own components. It can live beside another UI library
        for as long as you like, so there is no need to change the whole app at once.
      </Prose>
      <Bullets
        items={[
          'Start with a small screen that has a form, such as the settings. It shows quickly whether the theme fits.',
          'Then replace what appears everywhere: buttons, fields and rows of lists.',
          'Move dialogs and toasts after that. Use only one library for them, or two can be open at once.',
          'Remove the old library when nothing imports it anymore.',
        ]}
      />
    </Section>
    <Section title="Keep your brand">
      <Prose>
        `createTheme` makes light and dark colors from one color. If your brand has more, pass them
        as `light` and `dark`. [Themes](/guides/themes) lists every color. [Fonts](/guides/fonts)
        shows how to load the files.
      </Prose>
      <Code title="theme.ts">{THEME}</Code>
      <Prose>
        Give components of your own the same colors, and both kinds match on one screen:
      </Prose>
      <Code title="Notice.tsx">{OWN_PART}</Code>
    </Section>
    <Section title="Add another platform">
      <Prose>
        Your app can reach more devices later. [Web](/platforms/web), [Windows,
        Linux](/platforms/windows-and-linux) and [Android TV](/platforms/android-tv) can run from
        the project you have, and so can the Mac with Electron. [Apple TV](/platforms/apple-tv),
        [Wear OS](/platforms/wear-os) and a [native Mac app](/platforms/mac) need a project beside
        it that shares its screens.
      </Prose>
    </Section>
    <Section title="If something does not work">
      <Bullets
        items={[
          'Metro cannot find `@everykit/ui`: stop it and start it again with `npx expo start --clear`, or `npx react-native start --reset-cache` without Expo.',
          'An error names `RNSVG` or `RNCSafeAreaProvider`: the app was built before you installed the packages. Build it again.',
          'A swipe on a slider goes back a page on an iPhone: the native part is missing. Build the app again, and do not test this in Expo Go.',
          'Text is hard to read in dark mode: the page behind it has no color. Give it `colors.canvas` from [useTheme](/hooks/use-theme), as in the layout above, or set `scheme="light"` on the provider until your whole app has dark colors.',
          'Two copies of React: run `npm ls react`. All packages have to use the same one.',
          'The text has the font of the system: the font files are not loaded, or their names differ from the ones in `fonts`.',
        ]}
      />
    </Section>
  </Guide>
);

export { ExistingAppScreen as default };
