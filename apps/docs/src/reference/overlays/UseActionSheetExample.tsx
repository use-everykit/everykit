import { useState, type FC } from 'react';

import { Button, useActionSheet } from '@everykit/ui';

type Snooze = 'hour' | 'evening' | 'off';

const RESULTS: Readonly<Record<Snooze, string>> = {
  hour: 'Quiet for an hour',
  evening: 'Quiet until 18:00',
  off: 'Reminders are off',
};

const UseActionSheetExample: FC = () => {
  const pickAction = useActionSheet();
  const [snooze, setSnooze] = useState<Snooze>();

  const ask = async (): Promise<void> => {
    const choice = await pickAction<Snooze>({
      title: 'Pause reminders',
      options: [
        { value: 'hour', label: 'For an hour', icon: 'clock' },
        { value: 'evening', label: 'Until this evening', icon: 'moon' },
        { value: 'off', label: 'Turn them off', icon: 'x', danger: true },
      ],
    });
    if (choice !== undefined) setSnooze(choice);
  };

  return (
    <Button variant="secondary" icon="bell" onPress={() => void ask()}>
      {snooze === undefined ? 'Pause reminders' : RESULTS[snooze]}
    </Button>
  );
};

export { UseActionSheetExample };
