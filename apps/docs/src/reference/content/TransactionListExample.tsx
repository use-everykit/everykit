import { type FC } from 'react';

import { TransactionList, useToast, type Transaction } from '@everykit/ui';

const PAYMENTS: readonly Transaction[] = [
  {
    id: 'market',
    title: 'Farmers market',
    detail: 'Card',
    icon: 'carrot',
    amount: -23.8,
    day: '2027-03-09',
  },
  {
    id: 'refund',
    title: 'Rain jacket',
    detail: 'Refund',
    icon: 'bag',
    amount: 79,
    day: '2027-03-09',
  },
  {
    id: 'salary',
    title: 'Salary',
    detail: 'Lindgren Optics',
    icon: 'briefcase',
    amount: 2640,
    day: '2027-03-05',
  },
];

const TransactionListExample: FC = () => {
  const showToast = useToast();

  return (
    <TransactionList
      items={PAYMENTS}
      currency="EUR"
      today="2027-03-09"
      onPress={(id) => showToast(`Opens ${PAYMENTS.find((item) => item.id === id)?.title}`)}
    />
  );
};

export { TransactionListExample };
