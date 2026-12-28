import { useState, type FC } from 'react';

import { Checklist, useToast } from '@everykit/ui';

type Task = 'oven' | 'dough' | 'rest' | 'bake';

const ChecklistExample: FC = () => {
  const showToast = useToast();
  const [done, setDone] = useState<readonly Task[]>(['oven']);

  return (
    <Checklist
      label="Flatbread"
      items={[
        { value: 'oven', label: 'Heat the oven to 250 °C' },
        { value: 'dough', label: 'Mix flour, water, oil and salt' },
        {
          value: 'rest',
          label: 'Let the dough rest',
          action: {
            label: '20 min',
            icon: 'clock',
            onPress: () => showToast('The timer is running', { icon: 'clock' }),
          },
        },
        { value: 'bake', label: 'Roll it thin and bake for 6 minutes' },
      ]}
      value={done}
      onChange={setDone}
    />
  );
};

export { ChecklistExample };
