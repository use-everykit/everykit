import { type FC } from 'react';

import { ORDER_SCREEN, ROUTER_LAYOUT } from '@/catalog';
import { Bullets, Code, Guide, Prose, Section } from '@/components';

const InstallationScreen: FC = () => (
  <Guide path="/guides/installation">
    <Section title="What it needs">
      <Bullets
        items={[
          'React 19 or later, with a version of React Native that fits it.',
          '`react-native-svg` 15 or later, which draws the icons and charts.',
          '`react-native-safe-area-context` 5 or later, which tells how far the camera and the system bars reach into the screen.',
        ]}
      />
      <Prose>
        If you start from nothing, follow [New project](/guides/new-project). It goes through every
        platform step by step. If you have an app, [Existing app](/guides/existing-app) shows how to
        move it over one screen at a time.
      </Prose>
    </Section>
    <Section title="Install the packages">
      <Prose>In an Expo app, this picks the versions that fit your SDK:</Prose>
      <Code title="Terminal">
        npx expo install @everykit/ui react-native-svg react-native-safe-area-context
      </Code>
      <Prose>In an app without Expo:</Prose>
      <Code title="Terminal">
        npm install @everykit/ui react-native-svg react-native-safe-area-context
      </Code>
      <Prose>
        On an iPhone, an Apple TV and a Mac, Everykit has a small native part. Build the app again
        after you install the package, and it starts by itself. Android and the web need nothing
        more.
      </Prose>
    </Section>
    <Section title="Add the provider">
      <Prose>
        Put one [EverykitProvider](/base/everykit-provider) around the app. It hands out the theme
        and the language, and toasts, confirms and action sheets need it.
      </Prose>
      <Code title="src/app/_layout.tsx">{ROUTER_LAYOUT}</Code>
      <Prose>
        Everykit draws components, not the page behind them. `Pages` gives that page the `canvas`
        color of the theme, which is dark when the device is.
      </Prose>
    </Section>
    <Section title="Draw a screen">
      <Code title="src/app/index.tsx">{`${ORDER_SCREEN}\nexport { OrderScreen as default };`}</Code>
      <Prose>
        The package comes with its types. Your editor lists the props, and every page here has the
        same list.
      </Prose>
    </Section>
    <Section title="Props of the provider">
      <Bullets
        items={[
          '`theme` comes from `createTheme` or is one of the four in `themes`. See [Themes](/guides/themes).',
          '`scheme` is `system`, `light` or `dark`. It follows the device when left out.',
          '`locale` is a language tag such as `en-GB`. Dates, numbers and money are written its way. The default is `en`.',
          '`labels` replaces the words that components say on their own, such as "Close". See [Languages](/guides/languages).',
        ]}
      />
    </Section>
  </Guide>
);

export { InstallationScreen as default };
