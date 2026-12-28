import { useState, type FC } from 'react';

import { WalletStack, type WalletCard } from '@everykit/ui';

const CARDS: readonly WalletCard[] = [
  { id: 'gym', name: 'Gym', icon: 'dumbbell', detail: 'Off-peak', number: 'Member 30418' },
  {
    id: 'museum',
    name: 'Museum pass',
    icon: 'ticket',
    detail: 'Two adults',
    number: 'Until October',
    look: 'accent',
  },
  {
    id: 'bank',
    name: 'Joint account',
    icon: 'card',
    detail: 'Debit card',
    number: 'Ends in 8052',
    look: 'primary',
  },
];

const WalletStackExample: FC = () => {
  const [front, setFront] = useState<string>('bank');

  return <WalletStack label="Your cards" cards={CARDS} value={front} onChange={setFront} />;
};

export { WalletStackExample };
