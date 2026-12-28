import { useState, type FC } from 'react';

import { WatchScreen, WatchTasks } from '@everykit/ui';

import { useText, watchTasksText } from '@/i18n';

import { type WatchPageProps } from './types';

type Task = 'plants' | 'parcel' | 'bins' | 'school';

const WatchTodo: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchTasksText);
  const [done, setDone] = useState<readonly Task[]>(['plants']);

  return (
    <WatchScreen showsTime title={text.title} onBack={onBack}>
      <WatchTasks
        tasks={[
          { value: 'plants', label: text.plants },
          { value: 'parcel', ...text.parcel },
          { value: 'bins', label: text.bins },
          { value: 'school', ...text.school },
        ]}
        value={done}
        onChange={setDone}
      />
    </WatchScreen>
  );
};

export { WatchTodo };
