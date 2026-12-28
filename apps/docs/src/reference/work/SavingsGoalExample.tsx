import { useState, type FC } from 'react';

import { SavingsGoal } from '@everykit/ui';

const SavingsGoalExample: FC = () => {
  const [saved, setSaved] = useState<number>(1340);

  return (
    <SavingsGoal
      name="Trip to Iceland"
      saved={saved}
      goal={2000}
      currency="USD"
      perMonth={110}
      quickAdd={[20, 50, 100]}
      onAdd={(amount) => setSaved(saved + amount)}
    />
  );
};

export { SavingsGoalExample };
