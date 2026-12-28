import { type FC } from 'react';

import { WatchDeparture, WatchScreen } from '@everykit/ui';

import { useText, watchTrainsText } from '@/i18n';

import { type WatchPageProps } from './types';

const WatchTrains: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchTrainsText);

  return (
    <WatchScreen title={text.station} onBack={onBack}>
      <WatchDeparture
        now="14:20"
        departures={[
          { id: 'harbour-1', time: '14:24', ...text.harbour },
          { id: 'university', time: '14:23', expected: '14:31', ...text.university },
          { id: 'airport', time: '14:40', ...text.airport, isCancelled: true },
          { id: 'harbour-2', time: '14:44', ...text.harbour, detail: text.stops },
        ]}
      />
    </WatchScreen>
  );
};

export { WatchTrains };
