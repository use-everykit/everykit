import { type FC } from 'react';

import { Departures, useToast, type Departure } from '@everykit/ui';

const ROWS: readonly Departure[] = [
  { id: 'ghent', time: '08:12', to: 'Ghent', detail: 'Stops at Aalst', track: '4' },
  { id: 'namur', time: '08:17', expected: '08:26', to: 'Namur', track: '11' },
  { id: 'leuven', time: '08:21', to: 'Leuven', track: '2', hasNewTrack: true },
  { id: 'mons', time: '08:30', to: 'Mons', track: '7', isCancelled: true },
];

const DeparturesExample: FC = () => {
  const showToast = useToast();

  return (
    <Departures
      label="Departures from Brussels"
      rows={ROWS}
      onPressRow={(id) => showToast(`Train to ${ROWS.find((row) => row.id === id)?.to ?? id}`)}
    />
  );
};

export { DeparturesExample };
