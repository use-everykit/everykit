import { useState, type FC } from 'react';

import { BadgeShelf, type ShelfBadge } from '@everykit/ui';

type Award = 'early' | 'summit' | 'night' | 'rain' | 'hundred';

const AWARDS: readonly ShelfBadge<Award>[] = [
  {
    value: 'early',
    label: 'Early start',
    icon: 'sunrise',
    detail: 'On the trail before six, May 3',
    earned: true,
  },
  {
    value: 'summit',
    label: 'First summit',
    icon: 'mountain',
    detail: 'Reached on May 18',
    earned: true,
  },
  {
    value: 'night',
    label: 'Night out',
    icon: 'tent',
    detail: 'Sleep one night in a tent',
    earned: false,
  },
  {
    value: 'rain',
    label: 'Rain or shine',
    icon: 'umbrella',
    detail: 'Finished a hike in the rain, June 2',
    earned: true,
  },
  { value: 'hundred', label: '100 km', icon: 'footprints', detail: '27 km to go', earned: false },
];

const BadgeShelfExample: FC = () => {
  const [award, setAward] = useState<Award>('summit');

  return <BadgeShelf label="Hiking badges" badges={AWARDS} value={award} onChange={setAward} />;
};

export { BadgeShelfExample };
