import { useState, type FC } from 'react';

import { RouteField, type RadioOption } from '@everykit/ui';

type Station = 'ljubljana' | 'bled' | 'villach' | 'salzburg' | 'munich';

const STATIONS: readonly RadioOption<Station>[] = [
  { value: 'ljubljana', label: 'Ljubljana', detail: 'Main station' },
  { value: 'bled', label: 'Bled', detail: 'Lake side' },
  { value: 'villach', label: 'Villach' },
  { value: 'salzburg', label: 'Salzburg' },
  { value: 'munich', label: 'Munich', detail: 'East station' },
];

const RouteFieldExample: FC = () => {
  const [route, setRoute] = useState<readonly Station[]>(['ljubljana', 'villach', 'munich']);

  return <RouteField options={STATIONS} value={route} onChange={setRoute} />;
};

export { RouteFieldExample };
