import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  BalanceHeader,
  TabBar,
  TransactionList,
  useToast,
  type TabOption,
  type Transaction,
} from '@everykit/ui';

type Page = 'account' | 'cards' | 'savings' | 'me';

const PAGES: readonly TabOption<Page>[] = [
  { value: 'account', label: 'Account', icon: 'bank' },
  { value: 'cards', label: 'Cards', icon: 'card' },
  { value: 'savings', label: 'Savings', icon: 'coins' },
  { value: 'me', label: 'Me', icon: 'user', badge: 1 },
];

const PAYMENTS: readonly Transaction[] = [
  {
    id: 'bread',
    title: 'Bakery on the corner',
    detail: 'Card',
    icon: 'bread',
    amount: -7.4,
    day: '2027-03-12',
  },
  {
    id: 'shoes',
    title: 'Running shoes',
    detail: 'Refund',
    icon: 'bag',
    amount: 119,
    day: '2027-03-12',
  },
  {
    id: 'train',
    title: 'Train to Antwerp',
    detail: 'Card',
    icon: 'train',
    amount: -18.6,
    day: '2027-03-11',
  },
  {
    id: 'pay',
    title: 'Salary',
    detail: 'Vermeer Printing',
    icon: 'briefcase',
    amount: 2415,
    day: '2027-03-11',
  },
];

const MoneyScreen: FC = () => {
  const showToast = useToast();
  const [page, setPage] = useState<Page>('account');
  const [isHidden, setIsHidden] = useState<boolean>(false);

  return (
    <View style={styles.screen}>
      <View style={styles.content}>
        <BalanceHeader
          title="Everyday account"
          amount={3164.2}
          currency="EUR"
          hidden={isHidden}
          onHiddenChange={setIsHidden}
          actions={[
            { icon: 'plus', label: 'Add', onPress: () => showToast('Opens the top-up') },
            { icon: 'send', label: 'Send', onPress: () => showToast('Opens the transfer') },
          ]}
        />
        <TransactionList
          items={PAYMENTS}
          currency="EUR"
          today="2027-03-12"
          onPress={(id) =>
            showToast(`Opens ${PAYMENTS.find((payment) => payment.id === id)?.title ?? id}`)
          }
        />
      </View>
      <TabBar label="Pages of the bank" options={PAGES} value={page} onChange={setPage} />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flex: 1, gap: 20, paddingHorizontal: 16, paddingTop: 24, paddingBottom: 16 },
});

export { MoneyScreen };
