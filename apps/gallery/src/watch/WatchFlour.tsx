import { useState, type FC } from 'react';

import { WatchStepper } from '@everykit/ui';

import { useText, watchFlourText } from '@/i18n';

import { type WatchPageProps } from './types';

const WatchFlour: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchFlourText);
  const [grams, setGrams] = useState<number>(500);

  return (
    <WatchStepper
      label={text.label}
      value={grams}
      onChange={setGrams}
      max={1000}
      step={25}
      detail={text.detail}
      format={text.grams}
      onBack={onBack}
    />
  );
};

export { WatchFlour };
