import { useState, type FC } from 'react';

import { BuyButton, useToast } from '@everykit/ui';

const BuyButtonExample: FC = () => {
  const showToast = useToast();
  const [quantity, setQuantity] = useState<number>(2);

  return (
    <BuyButton
      price={14.5}
      currency="USD"
      quantity={quantity}
      onQuantityChange={setQuantity}
      max={8}
      onPress={() => showToast(`${quantity} tickets are in your cart`)}
    >
      Buy cinema tickets
    </BuyButton>
  );
};

export { BuyButtonExample };
