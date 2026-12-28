import { type FC } from 'react';

import { Group, Review } from '@everykit/ui';

const ReviewExample: FC = () => (
  <Group>
    <Review author={{ name: 'Milan Novak', variant: 'primary' }} stars={5} when="last week">
      Dry inside after two days of rain, and it packs down to the size of a water bottle.
    </Review>
    <Review author={{ name: 'Esther Mwangi' }} stars={3} when="in March">
      Good tent, but the pegs bend in hard ground. Bring your own.
    </Review>
  </Group>
);

export { ReviewExample };
