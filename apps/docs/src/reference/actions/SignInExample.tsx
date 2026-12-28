import { useEffect, useState, type FC } from 'react';

import { SignIn, type IconOption } from '@everykit/ui';

type Method = 'email' | 'phone' | 'passkey';

const METHODS: readonly IconOption<Method>[] = [
  { value: 'email', label: 'Continue with email', icon: 'mail' },
  { value: 'phone', label: 'Continue with phone', icon: 'phone' },
  { value: 'passkey', label: 'Use a passkey', icon: 'fingerprint' },
];

const SignInExample: FC = () => {
  const [busy, setBusy] = useState<Method>();

  useEffect((): (() => void) | undefined => {
    if (busy === undefined) return undefined;
    // Stands in for the request to your server.
    const timer = setTimeout(() => setBusy(undefined), 2000);
    return (): void => clearTimeout(timer);
  }, [busy]);

  return <SignIn label="Ways to sign in" methods={METHODS} busy={busy} onPick={setBusy} />;
};

export { SignInExample };
