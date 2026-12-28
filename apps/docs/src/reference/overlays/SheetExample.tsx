import { useState, type FC } from 'react';

import { Button, Sheet, Stepper, Text, TextField } from '@everykit/ui';

const SheetExample: FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [name, setName] = useState<string>('');
  const [people, setPeople] = useState<number>(2);

  return (
    <>
      <Button onPress={() => setIsOpen(true)}>Reserve a table</Button>
      <Sheet
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title="Reserve a table"
        footer={
          <Button disabled={name === ''} onPress={() => setIsOpen(false)}>
            {`Reserve for ${people}`}
          </Button>
        }
      >
        <Text color="muted">Friday, May 22 at 19:30. We hold the table for 15 minutes.</Text>
        <TextField label="Name" value={name} onChange={setName} />
        <Stepper label="People" value={people} min={1} max={8} onChange={setPeople} />
      </Sheet>
    </>
  );
};

export { SheetExample };
