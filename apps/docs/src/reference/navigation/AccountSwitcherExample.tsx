import { useState, type FC } from 'react';

import { AccountSwitcher, type Account } from '@everykit/ui';

type AccountId = 'own' | 'practice' | 'choir';

const ACCOUNTS: readonly Account<AccountId>[] = [
  { value: 'own', name: 'Amara Lindqvist', detail: 'Personal' },
  { value: 'practice', name: 'Hillside practice', detail: '4 unread' },
  { value: 'choir', name: 'Thursday choir', detail: 'Added a moment ago' },
];

const AccountSwitcherExample: FC = () => {
  const [account, setAccount] = useState<AccountId>('own');
  const [count, setCount] = useState<number>(2);

  return (
    <AccountSwitcher
      label="Account"
      accounts={ACCOUNTS.slice(0, count)}
      value={account}
      onChange={setAccount}
      onAdd={() => setCount(ACCOUNTS.length)}
    />
  );
};

export { AccountSwitcherExample };
