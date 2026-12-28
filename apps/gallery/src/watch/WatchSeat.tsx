import { type FC } from 'react';

import { WatchTicket } from '@everykit/ui';

import { seatCodes } from '@/components';
import { useText, watchTicketText } from '@/i18n';

import { type WatchPageProps } from './types';

const WatchSeat: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchTicketText);
  const [code] = seatCodes;
  if (code === undefined) return null;

  return <WatchTicket code={code} title={text.seat} detail={text.detail} onBack={onBack} />;
};

export { WatchSeat };
