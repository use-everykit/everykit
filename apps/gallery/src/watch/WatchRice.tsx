import { useState, type FC } from 'react';
import { Vibration } from 'react-native';

import { WatchList, WatchRow, WatchScreen, WatchTimer, type TimerTime } from '@everykit/ui';

import { useText, watchTimerText } from '@/i18n';

import { type WatchPageProps } from './types';

type Dish = 'rice' | 'eggs' | 'tea';

const DISHES = [
  { name: 'rice', minutes: 12 },
  { name: 'eggs', minutes: 6 },
  { name: 'tea', minutes: 3 },
] as const;

const WatchRice: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchTimerText);
  const [dish, setDish] = useState<Dish>('rice');
  const [time, setTime] = useState<TimerTime | null>(null);

  if (time !== null) {
    return (
      <WatchTimer
        label={text[dish]}
        value={time}
        onChange={setTime}
        onFinish={() => Vibration.vibrate([0, 400, 200, 400])}
        onClose={() => setTime(null)}
        onBack={() => setTime(null)}
      />
    );
  }
  return (
    <WatchScreen showsTime title={text.title} onBack={onBack}>
      <WatchList>
        {DISHES.map(({ name, minutes }) => (
          <WatchRow
            key={name}
            title={text[name]}
            value={text.minutes(minutes)}
            onPress={() => {
              setDish(name);
              setTime({ length: minutes * 60, passed: 0, startedAt: Date.now() });
            }}
          />
        ))}
      </WatchList>
    </WatchScreen>
  );
};

export { WatchRice };
