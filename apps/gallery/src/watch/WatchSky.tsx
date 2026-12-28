import { type FC } from 'react';

import { WatchScreen, WatchWeather } from '@everykit/ui';

import { useText, watchWeatherText } from '@/i18n';

import { type WatchPageProps } from './types';

const WatchSky: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchWeatherText);

  return (
    <WatchScreen title={text.place} onBack={onBack}>
      <WatchWeather
        hours={[
          { time: '13:00', degrees: 6, icon: 'rain', text: text.rain },
          { time: '14:00', degrees: 6, icon: 'rain', text: text.easing },
          { time: '15:00', degrees: 5, icon: 'cloud', text: text.dry },
          { time: '16:00', degrees: 3, icon: 'wind', text: text.wind },
          { time: '17:00', degrees: -1, icon: 'snow', text: text.snow },
        ]}
      />
    </WatchScreen>
  );
};

export { WatchSky };
