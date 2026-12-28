import { type FC } from 'react';

import { WatchRings, WatchScreen } from '@everykit/ui';

import { useText, watchGoalsText } from '@/i18n';

import { type WatchPageProps } from './types';

const WatchGoals: FC<WatchPageProps> = ({ onBack }) => {
  const { walk, stairs, stand } = useText(watchGoalsText);

  return (
    <WatchScreen showsTime onBack={onBack}>
      <WatchRings
        goals={[
          { ...walk, icon: 'footprints', value: 6.2, goal: 8 },
          { ...stairs, icon: 'building', value: 9, goal: 12 },
          { ...stand, icon: 'user', value: 7, goal: 10 },
        ]}
      />
    </WatchScreen>
  );
};

export { WatchGoals };
