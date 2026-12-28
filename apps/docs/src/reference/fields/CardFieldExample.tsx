import { useState, type FC } from 'react';

import { CardField, useToast, type CardDetails } from '@everykit/ui';

const CardFieldExample: FC = () => {
  const showToast = useToast();
  const [card, setCard] = useState<CardDetails>({
    number: '4242424242424242',
    expiry: '0929',
    code: '',
  });

  return (
    <CardField
      label="Pay by card"
      value={card}
      onChange={setCard}
      onComplete={({ number }) => showToast(`Card ending in ${number.slice(-4)} is ready`)}
      hint="You pay when the order ships."
    />
  );
};

export { CardFieldExample };
