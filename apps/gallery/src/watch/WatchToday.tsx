import { type FC } from 'react';

import { WatchCalendar, WatchScreen } from '@everykit/ui';

import { useText, watchCalendarText } from '@/i18n';

import { type WatchPageProps } from './types';

const WatchToday: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchCalendarText);

  return (
    <WatchScreen title={text.title} onBack={onBack}>
      <WatchCalendar
        now="11:35"
        events={[
          { id: 'physio', title: text.physio, from: '09:00', until: '09:40' },
          { id: 'lunch', title: text.lunch, from: '12:15', until: '13:30' },
          { id: 'call', title: text.call, from: '15:00', until: '15:15' },
          { id: 'choir', title: text.choir, from: '19:30', until: '21:00' },
        ]}
      />
    </WatchScreen>
  );
};

export { WatchToday };
