import { type FC } from 'react';

import { Bullets, Code, Guide, Prose, Section } from '@/components';

const OWN = `
import { Pressable, Text } from '@everykit/ui';

<Pressable role="button" onPress={openMap}>
  <Text>Open the map</Text>
</Pressable>;
`;

const MouseAndKeyboardScreen: FC = () => (
  <Guide path="/guides/mouse-and-keyboard">
    <Section title="Mouse">
      <Prose>
        On the web, everything that can be pressed gets a little darker or lighter under the mouse.
        On an iPad with a trackpad it gets the hover effect of the system. Touch screens show
        neither.
      </Prose>
    </Section>
    <Section title="Keys">
      <Bullets
        items={[
          'Tab goes from one part to the next. Radio buttons, tabs and segments count as one stop.',
          'The arrow keys move inside of such a set, and through menus and calendars.',
          'The arrow keys also move a slider. Page up and page down take larger steps, home and end go to the edges.',
          'Enter and the space bar press a button.',
          'Escape closes dialogs, sheets and menus, and the focus returns to where it was.',
        ]}
      />
      <Prose>
        A ring shows where the keyboard is. It stays away while someone uses a mouse or a finger.
      </Prose>
    </Section>
    <Section title="Your own components">
      <Prose>
        Use [Pressable](/base/pressable) from Everykit in place of the one from React Native, and
        your own parts get the same hover style and ring.
      </Prose>
      <Code title="OpenMap.tsx">{OWN}</Code>
    </Section>
    <Section title="Shortcuts">
      <Prose>
        [CommandSearch](/overlays/command-search) opens a list of commands that people search by
        typing. The search of this site is one: press `/` to open it.
      </Prose>
    </Section>
    <Section title="On the Mac">
      <Prose>
        Buttons only take part in the tab order when &quot;Keyboard navigation&quot; is on in the
        system settings, as in every Mac app. Text fields always do.
      </Prose>
    </Section>
  </Guide>
);

export { MouseAndKeyboardScreen as default };
