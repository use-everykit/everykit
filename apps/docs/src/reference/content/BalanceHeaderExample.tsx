import { useState, type FC } from 'react';

import { BalanceHeader, useToast } from '@everykit/ui';

const BalanceHeaderExample: FC = () => {
  const showToast = useToast();
  const [isHidden, setIsHidden] = useState<boolean>(false);

  return (
    <BalanceHeader
      title="Everyday account"
      amount={2380.45}
      currency="EUR"
      hidden={isHidden}
      onHiddenChange={setIsHidden}
      actions={[
        { icon: 'plus', label: 'Add', onPress: () => showToast('Opens the top-up') },
        { icon: 'send', label: 'Send', onPress: () => showToast('Opens the transfer') },
      ]}
      pockets={[
        { label: 'Rent', amount: 900 },
        { label: 'Holiday', amount: 415 },
      ]}
    />
  );
};

export { BalanceHeaderExample };
