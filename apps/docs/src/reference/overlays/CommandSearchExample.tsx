import { useState, type FC } from 'react';

import { Button, CommandSearch, type Command } from '@everykit/ui';

const CommandSearchExample: FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('What do you want to do?');

  const commands: readonly Command[] = [
    {
      label: 'New invoice',
      keywords: 'bill create',
      icon: 'receipt',
      keys: ['N'],
      onPress: () => setMessage('Invoice 1048 started'),
    },
    {
      label: 'Find a customer',
      keywords: 'client contact',
      icon: 'user',
      keys: ['F'],
      onPress: () => setMessage('Customers opened'),
    },
    {
      label: 'Export this month',
      keywords: 'download csv accountant',
      icon: 'download',
      onPress: () => setMessage('Export is on its way'),
    },
    { label: 'Lock the screen', icon: 'lock', onPress: () => setMessage('Locked') },
  ];

  return (
    <>
      <Button variant="secondary" icon="search" onPress={() => setIsOpen(true)}>
        {message}
      </Button>
      <CommandSearch
        open={isOpen}
        onClose={() => setIsOpen(false)}
        commands={commands}
        placeholder="Type a command"
      />
    </>
  );
};

export { CommandSearchExample };
