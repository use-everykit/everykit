import { type FC } from 'react';

import { WatchFace } from '@everykit/ui';

import { useText, watchDigitsText } from '@/i18n';

import { type WatchPageProps } from './types';

const WatchDigits: FC<WatchPageProps> = ({ onBack }) => {
  const { battery, water, next } = useText(watchDigitsText);

  return (
    <WatchFace
      variant="digits"
      rings={[
        { ...battery, share: 0.68 },
        { ...water, share: 5 / 8 },
      ]}
      line={next}
      onBack={onBack}
    />
  );
};

export { WatchDigits };
