import { type FC } from 'react';

import { Bullets, Code, Guide, Prose, Section } from '@/components';

const LABEL = `
<IconButton icon="trash" label="Delete the photo" onPress={deletePhoto} />
<Slider label="Volume" value={volume} onChange={setVolume} />
<Icon name="lock" label="Private" />
`;

const AccessibilityScreen: FC = () => (
  <Guide path="/guides/accessibility">
    <Section title="Names for screen readers">
      <Prose>
        Components set their role and their state: a switch says that it is one, and whether it is
        on. The name comes from you, through `label`, `title` or the text inside. Where nothing
        visible names a part, the prop is required, so TypeScript reminds you.
      </Prose>
      <Code title="Names.tsx">{LABEL}</Code>
      <Bullets
        items={[
          'Name what a button does, "Delete the photo", and not the icon it shows.',
          'Leave out the label of an icon when the text beside it says the same.',
          'Charts are read value by value. Give each one a `label` that tells what it is about.',
          'Pass translated `labels` to the provider. Screen readers say those words as well.',
        ]}
      />
    </Section>
    <Section title="Contrast">
      <Prose>
        `createTheme` moves your brand color until white text on it has a contrast of at least 6 to
        1. Muted text gets at least 5 to 1 on the background of rows and cards, and borders 3 to 1.
        If you write a theme by hand, check it with [contrast](/helpers/contrast).
      </Prose>
    </Section>
    <Section title="Large text">
      <Prose>
        Text follows the size that people set on their device. Rows, buttons and fields grow with it
        and wrap their text. Set `minHeight` instead of `height` in your own components, or the text
        will be cut.
      </Prose>
    </Section>
    <Section title="Keyboard">
      <Prose>
        On the web and on the Mac everything can be reached and used with keys. The keys are listed
        under [Mouse and keyboard](/guides/mouse-and-keyboard).
      </Prose>
    </Section>
    <Section title="What has been tested">
      <Prose>
        Roles, names and states are covered by the tests of the library, and the pages have been
        checked at twice the normal text size. Nobody has gone through every component with
        VoiceOver or TalkBack on a real device yet. Do that with your own screens before you publish
        them.
      </Prose>
    </Section>
  </Guide>
);

export { AccessibilityScreen as default };
