import { useState, type FC } from 'react';

import { PaymentFailed, useToast } from '@everykit/ui';

type Method = 'same' | 'other' | 'bank';

const PaymentFailedExample: FC = () => {
  const showToast = useToast();
  const [method, setMethod] = useState<Method>('other');

  return (
    <PaymentFailed
      title="Your bank said no"
      text="Nothing was charged. The order is held until 5 PM."
      label="How do you want to pay?"
      options={[
        { value: 'same', label: 'Try the same card', detail: 'Ending in 4821' },
        { value: 'other', label: 'Use another card' },
        { value: 'bank', label: 'Bank transfer', detail: 'Takes one working day' },
      ]}
      value={method}
      onChange={setMethod}
      action={{ label: 'Pay $68.40', onPress: () => showToast('Asking your bank') }}
    />
  );
};

export { PaymentFailedExample };
