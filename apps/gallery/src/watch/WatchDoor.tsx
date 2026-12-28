import { useState, type FC } from 'react';

import { WatchKeypad, WatchMessage } from '@everykit/ui';

import { useText, watchDoorText } from '@/i18n';

import { type WatchPageProps } from './types';

const CODE: string = '2580';

const WatchDoor: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchDoorText);
  const [code, setCode] = useState<string>('');
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const close = (): void => {
    setIsOpen(false);
    setCode('');
  };

  return (
    <>
      <WatchKeypad
        label={text.label}
        value={code}
        onChange={setCode}
        onComplete={(entered) => setIsOpen(entered === CODE)}
        error={code.length === CODE.length && code !== CODE ? text.wrong : undefined}
        onBack={onBack}
      />
      <WatchMessage open={isOpen} variant="done" icon="unlock" title={text.open} onClose={close} />
    </>
  );
};

export { WatchDoor };
