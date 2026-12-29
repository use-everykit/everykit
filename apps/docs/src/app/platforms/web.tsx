import { type FC } from 'react';

import { Bullets, Code, Guide, Prose, Section } from '@/components';

const APP_JSON = `
{
  "expo": {
    "web": {
      "bundler": "metro",
      "output": "static"
    }
  }
}
`;

const SIZE = `
import { useWindowSize } from '@everykit/ui';

const { width } = useWindowSize();
const isWide = width >= 900;
`;

const WebScreen: FC = () => (
  <Guide path="/platforms/web">
    <Section title="Start a new site">
      <Prose>
        A new Expo project already runs in the browser, so one project can be your site and your
        phone app.
      </Prose>
      <Code title="Terminal">
        {`
npx create-expo-app@latest bakery
cd bakery
npm run reset-project
npx expo install @everykit/ui react-native-svg react-native-safe-area-context
npx expo start --web
`}
      </Code>
      <Prose>
        Then copy the provider and the first screen from [New project](/guides/new-project).
        Everykit runs on [React Native for Web](https://necolas.github.io/react-native-web/). This
        site is made with it: the pages, the search and every example.
      </Prose>
    </Section>
    <Section title="Add the web to a phone app">
      <Prose>An Expo app that had no web version so far needs two more packages:</Prose>
      <Code title="Terminal">
        {`
npx expo install react-dom react-native-web
npx expo start --web
`}
      </Code>
    </Section>
    <Section title="Put it online">
      <Code title="Terminal">npx expo export --platform web</Code>
      <Prose>
        This writes the whole site to the folder `dist`. With the static output below, any host for
        plain files can serve it.
      </Prose>
    </Section>
    <Section title="Make it a desktop app">
      <Prose>
        The exported site can also become an app for Windows, Linux and the Mac. [Windows and
        Linux](/platforms/windows-and-linux) shows how.
      </Prose>
    </Section>
    <Section title="Prerendered pages">
      <Prose>
        With `output` set to `static`, Expo Router writes an HTML file for every route. Search
        engines and people with slow connections get the text at once. Components draw the same on
        the server and in the browser, and read the clock or the size of the window only after that.
      </Prose>
      <Code title="app.json">{APP_JSON}</Code>
      <Bullets
        items={[
          'Pass `today` to calendars on prerendered pages, or they mark the day only after the page has started.',
          'Scroll bars and other things the browser draws are light or dark like the theme. A `color-scheme` or `scrollbar-color` in your own CSS wins.',
          'Pages are written in light colors. People who prefer dark get theirs when React starts.',
        ]}
      />
    </Section>
    <Section title="HTML that makes sense">
      <Bullets
        items={[
          'Roles become the matching elements or ARIA roles, such as `button`, `nav` and `h1`.',
          '[Link](/actions/link) draws a real link that opens in a new tab and can be copied.',
          'The `display`, `title` and `heading` variants of [Text](/base/text) become `h1`, `h2` and `h3`. Set `aria-level` for another level.',
        ]}
      />
    </Section>
    <Section title="Size of the window">
      <Prose>
        Components follow the room they have. For the layout of your pages,
        [useWindowSize](/hooks/use-window-size) gives the current width and height.
      </Prose>
      <Code title="Page.tsx">{SIZE}</Code>
    </Section>
    <Section title="Mouse and keys">
      <Prose>
        Hover styles, focus rings and keys are described under [Mouse and
        keyboard](/guides/mouse-and-keyboard).
      </Prose>
    </Section>
  </Guide>
);

export { WebScreen as default };
