import { useEffect, useState, type FC } from 'react';

import { WatchMessage, WatchPay } from '@everykit/ui';

import { useText, watchPaymentText } from '@/i18n';

import { type WatchPageProps } from './types';

type Payment = 'open' | 'busy' | 'paid';

const BANK_TAKES: number = 1200;

const WatchCoffee: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchPaymentText);
  const [payment, setPayment] = useState<Payment>('open');

  useEffect((): (() => void) | undefined => {
    if (payment !== 'busy') return undefined;
    const timer = setTimeout(() => setPayment('paid'), BANK_TAKES);
    return (): void => clearTimeout(timer);
  }, [payment]);

  return (
    <>
      <WatchPay
        payee={text.payee}
        amount={13.4}
        currency={text.currency}
        method={text.method}
        busy={payment === 'busy'}
        onPay={() => setPayment('busy')}
        onBack={onBack}
      />
      <WatchMessage
        open={payment === 'paid'}
        variant="done"
        title={text.paid}
        detail={text.paidDetail}
        onClose={() => setPayment('open')}
      />
    </>
  );
};

export { WatchCoffee };
