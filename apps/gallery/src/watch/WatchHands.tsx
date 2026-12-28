import { type FC } from 'react';

import { WatchFace } from '@everykit/ui';

import { useText, watchHandsText } from '@/i18n';

import { type WatchPageProps } from './types';

const WatchHands: FC<WatchPageProps> = ({ onBack }) => {
  const { steps, rain, next } = useText(watchHandsText);

  return (
    <WatchFace
      rings={[
        { ...steps, share: 0.62 },
        { ...rain, share: 0.25 },
      ]}
      line={next}
      onBack={onBack}
    />
  );
};

export { WatchHands };
