import { type FC } from 'react';

import { APP, ORDER_SCREEN } from '@/catalog';
import { Bullets, Code, Guide, Prose, Section, Step } from '@/components';

const LIST = `
import { FlatList } from 'react-native';

import { useScrollDirection } from '@everykit/ui';

const direction = useScrollDirection();

<FlatList {...direction} data={orders} renderItem={renderOrder} />;
`;

const MacScreen: FC = () => (
  <Guide path="/platforms/mac">
    <Section title="Native or Electron">
      <Prose>There are two ways to a Mac app, and Everykit works with both.</Prose>
      <Bullets
        items={[
          'Native, with React Native macOS. The app draws with the parts of the system and works with VoiceOver through its own native part. The gallery of Everykit takes 41 MB this way. It needs a project of its own on React Native 0.83.',
          'Electron, with the web version of your app in a window. It stays in your Expo project and gives you Windows and Linux too. Each app contains a whole browser, and the same gallery takes about 250 MB.',
        ]}
      />
      <Prose>
        Take Electron if your app already runs on the web, or if you want Windows and Linux as well.
        Take the native way for an app that is made for the Mac first, or that needs native Mac
        packages.
      </Prose>
    </Section>
    <Section title="With Electron">
      <Prose>
        The steps are the same for all three systems and are on [the page for Windows and
        Linux](/platforms/windows-and-linux). In the code `Platform.OS` is `web` there, and `macos`
        in a native app. Everything below is about the native way.
      </Prose>
    </Section>
    <Section title="Start a new native app">
      <Prose>
        A native app runs on [React Native macOS](https://github.com/microsoft/react-native-macos).
        Expo has no Mac apps, so the project starts with the React Native command line. You need a
        Mac with Xcode and [CocoaPods](https://cocoapods.org).
      </Prose>
      <Step number={1} title="Create the project">
        <Code title="Terminal">
          {`
npx @react-native-community/cli@latest init Bakery --version 0.83.10
cd Bakery
`}
        </Code>
        <Prose>
          React Native macOS follows React Native with some delay. Its latest version is 0.83, and
          both need the same number in the middle.
        </Prose>
      </Step>
      <Step number={2} title="Add the Mac">
        <Code title="Terminal">npx react-native-macos-init</Code>
        <Prose>
          This makes a `macos` folder with the Xcode project beside `ios` and `android`.
        </Prose>
      </Step>
      <Step number={3} title="Add Everykit">
        <Code title="Terminal">
          {`
npm install @everykit/ui react-native-svg react-native-safe-area-context
pod install --project-directory=macos
`}
        </Code>
      </Step>
      <Step number={4} title="Add the provider and a screen">
        <Code title="App.tsx">{APP}</Code>
        <Code title="OrderScreen.tsx">{`${ORDER_SCREEN}\nexport { OrderScreen };`}</Code>
      </Step>
      <Step number={5} title="Run it">
        <Code title="Terminal">npx react-native run-macos</Code>
      </Step>
    </Section>
    <Section title="Add a native app to a project you have">
      <Bullets
        items={[
          'An app without Expo on React Native 0.83 can take the steps above from number 2 on.',
          'An Expo app, or one on another version, needs a second project beside it that imports the same screens. [One codebase for all of them](/guides/new-project) shows the folders.',
          'Packages without a Mac version do not work there. Look for `macos` in their documentation before you share a screen that uses them.',
        ]}
      />
      <Prose>
        There is no `expo-font` either. Add your font files to the Xcode project of the `macos`
        folder, and name them in the theme.
      </Prose>
    </Section>
    <Section title="Dialogs, sheets and menus">
      <Prose>
        React Native macOS has no `Modal`. Everykit opens dialogs, sheets and menus inside the
        window, and escape closes them. They read the theme and the language, but no context of your
        own that lies between `EverykitProvider` and the dialog. Put such a context above the
        provider.
      </Prose>
    </Section>
    <Section title="Scrolling from right to left">
      <Prose>
        On a page that reads from right to left, React Native macOS mirrors what is inside a scroll
        view. Use [ScrollView](/base/scroll-view) from Everykit, and give a `FlatList` the styles of
        [useScrollDirection](/hooks/use-scroll-direction).
      </Prose>
      <Code title="Orders.tsx">{LIST}</Code>
      <Prose>
        Add your own styles in an array, before the ones from the hook. On other platforms the hook
        adds nothing.
      </Prose>
    </Section>
    <Section title="Size of the window">
      <Prose>
        `useWindowDimensions` gives the size of the screen while another app is in front. Use
        [useWindowSize](/hooks/use-window-size), which always gives the size of the window.
      </Prose>
    </Section>
    <Section title="The native part">
      <Prose>
        `pod install` adds a small native part. It starts by itself and works for the whole app,
        your own components included.
      </Prose>
      <Bullets
        items={[
          'The tab key goes from one button or field to the next, and stays inside an open dialog.',
          'Escape leaves a text field. Without this it would quit the app.',
          'VoiceOver can press buttons and move sliders.',
          'The page scrolls on when the mouse is over a long text field with nothing to scroll in it.',
        ]}
      />
    </Section>
  </Guide>
);

export { MacScreen as default };
