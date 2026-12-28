import { useState, type FC } from 'react';

import { AmountPad, Button, useToast } from '@everykit/ui';

const AmountPadExample: FC = () => {
  const showToast = useToast();
  const [amount, setAmount] = useState<string>('24.50');

  return (
    <AmountPad
      label="Amount to send"
      value={amount}
      onChange={setAmount}
      currency="USD"
      presets={[10, 25, 50]}
      hint="To Rui, for the concert tickets"
      action={
        <Button
          disabled={Number(amount) === 0}
          onPress={() => showToast(`Sent $${amount}`, { icon: 'check' })}
        >
          Send
        </Button>
      }
    />
  );
};

export { AmountPadExample };
