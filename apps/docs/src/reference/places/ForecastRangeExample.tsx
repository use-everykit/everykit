import { type FC } from 'react';

import { ForecastRange, type ForecastDay } from '@everykit/ui';

const DAYS: readonly ForecastDay[] = [
  { day: '2027-03-04', low: 3, high: 9, icon: 'cloud', text: 'Overcast' },
  { day: '2027-03-05', low: 1, high: 11, icon: 'cloud-sun', text: 'Sun and clouds' },
  { day: '2027-03-06', low: 4, high: 14, icon: 'sun', text: 'Sunny' },
  { day: '2027-03-07', low: 6, high: 12, icon: 'rain', text: 'Showers' },
  { day: '2027-03-08', low: -1, high: 5, icon: 'snow', text: 'Sleet' },
  { day: '2027-03-09', low: -3, high: 4, icon: 'wind', text: 'Strong wind' },
];

const ForecastRangeExample: FC = () => <ForecastRange days={DAYS} today="2027-03-04" />;

export { ForecastRangeExample };
