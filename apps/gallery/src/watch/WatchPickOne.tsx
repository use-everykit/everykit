import { useState, type FC } from 'react';

import { WatchChoice, WatchScreen } from '@everykit/ui';

import { useText, watchChoiceText } from '@/i18n';

import { type WatchPageProps } from './types';

type Egg = 'soft' | 'medium' | 'hard';

const EGGS: readonly Egg[] = ['soft', 'medium', 'hard'];

const WatchPickOne: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchChoiceText);
  const [egg, setEgg] = useState<Egg | undefined>('medium');

  return (
    <WatchScreen title={text.label} onBack={onBack}>
      <WatchChoice
        label={text.label}
        options={EGGS.map((value) => ({ value, label: text[value] }))}
        value={egg}
        onChange={setEgg}
      />
    </WatchScreen>
  );
};

export { WatchPickOne };
