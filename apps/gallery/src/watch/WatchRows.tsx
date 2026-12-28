import { useState, type FC } from 'react';

import { WatchList, WatchRow, WatchScreen } from '@everykit/ui';

import { useText, watchRowsText } from '@/i18n';

import { type WatchPageProps } from './types';

const WatchRows: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchRowsText);
  const [isParcelOpen, setIsParcelOpen] = useState<boolean>(false);

  return (
    <WatchScreen showsTime title={text.title} onBack={onBack}>
      <WatchList title={text.today}>
        <WatchRow
          icon="box"
          title={text.parcel}
          detail={isParcelOpen ? text.parcelOpened : text.parcelDetail}
          onPress={() => setIsParcelOpen(!isParcelOpen)}
        />
        <WatchRow icon="bus" title={text.bus} detail={text.busDetail} value={text.busIn} />
        <WatchRow icon="footprints" title={text.steps} value={text.stepCount} />
        <WatchRow
          disabled
          icon="flame"
          title={text.boiler}
          detail={text.boilerDetail}
          onPress={() => undefined}
        />
      </WatchList>
    </WatchScreen>
  );
};

export { WatchRows };
