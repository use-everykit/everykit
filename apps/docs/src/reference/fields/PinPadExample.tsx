import { useState, type FC } from 'react';

import { PinPad, useToast } from '@everykit/ui';

const PIN: string = '2580';

const PinPadExample: FC = () => {
  const showToast = useToast();
  const [pin, setPin] = useState<string>('');
  const [error, setError] = useState<string>();

  const unlock = (): void => {
    setPin('');
    showToast('Unlocked', { icon: 'unlock' });
  };

  return (
    <PinPad
      label="Enter 2580 to unlock"
      value={pin}
      onChange={(typed) => {
        setPin(typed);
        setError(undefined);
      }}
      onComplete={(typed) => (typed === PIN ? unlock() : setError('Wrong PIN, try again'))}
      error={error}
      biometrics="fingerprint"
      onBiometrics={unlock}
    />
  );
};

export { PinPadExample };
