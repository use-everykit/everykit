import { useState, type FC } from 'react';

import { WatchList, WatchScreen, WatchToggle } from '@everykit/ui';

import { useText, watchTogglesText } from '@/i18n';

import { type WatchPageProps } from './types';

const WatchToggles: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchTogglesText);
  const [isSilent, setIsSilent] = useState<boolean>(true);
  const [wakes, setWakes] = useState<boolean>(false);
  const [isLocated, setIsLocated] = useState<boolean>(true);

  return (
    <WatchScreen showsTime title={text.title} onBack={onBack}>
      <WatchList>
        <WatchToggle
          title={text.silent}
          {...(isSilent && { detail: text.silentDetail })}
          value={isSilent}
          onChange={setIsSilent}
        />
        <WatchToggle title={text.wrist} value={wakes} onChange={setWakes} />
        <WatchToggle title={text.location} value={isLocated} onChange={setIsLocated} />
        <WatchToggle
          disabled
          title={text.phone}
          detail={text.phoneDetail}
          value={false}
          onChange={() => undefined}
        />
      </WatchList>
    </WatchScreen>
  );
};

export { WatchToggles };
