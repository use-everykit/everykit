import { type FC } from 'react';

import { WatchHeartRate, WatchScreen } from '@everykit/ui';

import { useText, watchHeartText } from '@/i18n';

import { type WatchPageProps } from './types';

const RATES: readonly number[] = [
  58, 57, 61, 74, 82, 79, 76, 91, 118, 124, 109, 88, 80, 77, 73, 75, 71, 69,
];

const WatchHeart: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchHeartText);

  return (
    <WatchScreen showsTime onBack={onBack}>
      <WatchHeartRate rate={72} history={RATES} detail={text.since} />
    </WatchScreen>
  );
};

export { WatchHeart };
