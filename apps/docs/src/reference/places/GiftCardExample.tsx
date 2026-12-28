import { type FC } from 'react';

import { GiftCard, useToast } from '@everykit/ui';

const GiftCardExample: FC = () => {
  const showToast = useToast();

  return (
    <GiftCard
      amount={40}
      currency="GBP"
      shop="Harbor Books"
      from="Priya"
      note="For the long train rides"
      until="2028-02-29"
      code="MOSS 3315 INK"
      onCopy={() => showToast('Code copied')}
    />
  );
};

export { GiftCardExample };
