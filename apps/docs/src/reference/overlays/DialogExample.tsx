import { useState, type FC } from 'react';

import { Button, Dialog, Group } from '@everykit/ui';

const DialogExample: FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isLate, setIsLate] = useState<boolean>(false);

  const answer = (isMoved: boolean): void => {
    setIsLate(isMoved);
    setIsOpen(false);
  };

  return (
    <>
      <Button variant="secondary" icon="clock" onPress={() => setIsOpen(true)}>
        {isLate ? 'Pickup at 18:30' : 'Pickup at 17:00'}
      </Button>
      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title="The bakery is running late"
        actions={
          <Group>
            <Button onPress={() => answer(true)}>Pick up at 18:30</Button>
            <Button variant="secondary" onPress={() => answer(false)}>
              Keep 17:00, without the rye
            </Button>
          </Group>
        }
      >
        Your rye bread needs another hour in the oven. The rest of the order is ready.
      </Dialog>
    </>
  );
};

export { DialogExample };
