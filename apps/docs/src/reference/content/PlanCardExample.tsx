import { useState, type FC } from 'react';

import { PlanCard } from '@everykit/ui';

const PlanCardExample: FC = () => {
  const [isChosen, setIsChosen] = useState<boolean>(false);

  return (
    <PlanCard
      name="Studio"
      price={12}
      currency="USD"
      period="a month"
      includes={['Unlimited projects', 'Five people', 'Exports without a watermark']}
      action={isChosen ? 'This is your plan' : 'Switch to Studio'}
      onChoose={() => setIsChosen(true)}
      disabled={isChosen}
    />
  );
};

export { PlanCardExample };
