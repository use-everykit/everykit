import { useState, type FC } from 'react';

import { WeatherNow, type WeatherHour } from '@everykit/ui';

const HOURS: readonly WeatherHour[] = [
  { time: '10:00', degrees: 14, icon: 'fog', text: 'Fog, clearing' },
  { time: '11:00', degrees: 17, icon: 'cloud-sun', text: 'Some sun' },
  { time: '12:00', degrees: 20, icon: 'sun', text: 'Sunny' },
  { time: '13:00', degrees: 22, icon: 'sun', text: 'Sunny' },
  { time: '14:00', degrees: 21, icon: 'cloud', text: 'Clouds from the west' },
  { time: '15:00', degrees: 18, icon: 'storm', text: 'Thunderstorm' },
  { time: '16:00', degrees: 16, icon: 'rain', text: 'Rain, easing off' },
];

const WeatherNowExample: FC = () => {
  const [hour, setHour] = useState<string>('10:00');

  return <WeatherNow place="Galway" hours={HOURS} value={hour} onChange={setHour} />;
};

export { WeatherNowExample };
