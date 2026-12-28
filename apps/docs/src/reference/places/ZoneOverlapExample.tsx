import { useState, type FC } from 'react';

import { ZoneOverlap, type ZonePerson } from '@everykit/ui';

const TEAM: readonly ZonePerson[] = [
  { id: 'dana', name: 'Dana', place: 'Toronto', timeZone: 'America/Toronto' },
  { id: 'femi', name: 'Femi', place: 'Lagos', timeZone: 'Africa/Lagos' },
  {
    id: 'anya',
    name: 'Anya',
    place: 'Dubai',
    timeZone: 'Asia/Dubai',
    work: { from: '08:00', until: '17:00' },
  },
];

const ZoneOverlapExample: FC = () => {
  const [hour, setHour] = useState<number>(9);

  return (
    <ZoneOverlap
      label="Hour in Toronto"
      people={TEAM}
      home="America/Toronto"
      day="2027-04-15"
      value={hour}
      onChange={setHour}
    />
  );
};

export { ZoneOverlapExample };
