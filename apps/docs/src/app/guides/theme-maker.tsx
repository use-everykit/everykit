import { type FC } from 'react';

import { Bullets, Guide, Prose, Section } from '@/components';
import { ThemeMaker } from '@/themeMaker';

const ThemeMakerScreen: FC = () => (
  <Guide path="/guides/theme-maker">
    <Section title="Mix your colors">
      <Prose>
        Pick a theme to start from, then a color to change. The small shop below shows the result,
        and the code at the end is ready to copy.
      </Prose>
      <ThemeMaker />
    </Section>
    <Section title="How to go about it">
      <Bullets
        items={[
          'Start with `primary`. It has the biggest effect, and the text on it follows by itself.',
          'Change light and dark separately. A color that is right on white is often too dark on black.',
          'Watch the contrast under the color. Text needs 4.5 to 1, and large text or icons need 3 to 1.',
          'Two more colors, `scrim` and `hover`, are see-through and not in the list. [Themes](/guides/themes) explains them.',
        ]}
      />
    </Section>
  </Guide>
);

export { ThemeMakerScreen as default };
