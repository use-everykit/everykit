import { type FC } from 'react';

import { Itinerary, type ItineraryStop } from '@everykit/ui';

const STOPS: readonly ItineraryStop[] = [
  {
    id: 'hostel',
    time: '09:10',
    name: 'Hostel',
    legs: [{ icon: 'walk', text: 'Walk 6 minutes' }],
  },
  {
    id: 'square',
    time: '09:18',
    name: 'Mill Square',
    legs: [
      {
        icon: 'tram',
        line: 'Tram 4',
        text: '3 stops',
        via: ['Old Harbor', 'Fish Market', 'Library'],
      },
    ],
  },
  {
    id: 'station',
    time: '09:31',
    name: 'South Station',
    legs: [
      { icon: 'clock', text: 'Change here, 8 minutes' },
      { icon: 'bus', line: 'Bus 118', text: '5 minutes late', isLate: true },
    ],
  },
  { id: 'castle', time: '10:05', name: 'Castle gate' },
];

const ItineraryExample: FC = () => <Itinerary stops={STOPS} />;

export { ItineraryExample };
