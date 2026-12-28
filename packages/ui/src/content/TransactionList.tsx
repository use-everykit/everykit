import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, Text, useMoney, useStableHandler } from '../base';
import { IconTile } from './IconTile';
import { ListItem } from './ListItem';
import { transactionDays, type Transaction } from './transactionDays';
import { useDayName } from './useDayName';

interface TransactionListProps {
  readonly items: readonly Transaction[];
  /** A code such as EUR. */
  readonly currency: string;
  /** An ISO day. With it, recent days read as today and yesterday. */
  readonly today?: string;
  readonly onPress?: (id: string) => void;
}

interface RowProps extends Pick<Transaction, 'amount' | 'detail' | 'icon' | 'id' | 'title'> {
  readonly currency: string;
  readonly onPress: ((id: string) => void) | undefined;
}

const Row: FC<RowProps> = ({ id, title, detail, icon, amount, currency, onPress }) => {
  const money = useMoney(currency);

  return (
    <ListItem
      leading={<IconTile icon={icon} tone={amount > 0 ? 'good' : 'neutral'} />}
      title={title}
      detail={detail}
      trailing={
        <Text weight="semibold" color={amount > 0 ? 'good' : 'ink'}>
          {money(amount, { signed: true })}
        </Text>
      }
      onPress={onPress && ((): void => onPress(id))}
    />
  );
};

const MemoRow = memo(Row);

const TransactionList: FC<TransactionListProps> = ({ items, currency, today, onPress }) => {
  const money = useMoney(currency);
  const dayName = useDayName(today);
  const press = useStableHandler((id: string): void => onPress?.(id));

  return (
    <View style={styles.days}>
      {transactionDays(items).map(({ day, total, items: ofDay }) => (
        <View key={day} style={styles.day}>
          <View style={styles.header}>
            <Text weight="semibold" style={styles.name}>
              {dayName(day)}
            </Text>
            <Text style={styles.total}>{money(total, { signed: true })}</Text>
          </View>
          <Group>
            {ofDay.map(({ id, title, detail, icon, amount }) => (
              <MemoRow
                key={id}
                id={id}
                title={title}
                detail={detail}
                icon={icon}
                amount={amount}
                currency={currency}
                onPress={onPress && press}
              />
            ))}
          </Group>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  days: { gap: 22 },
  day: { gap: 10 },
  header: { flexDirection: 'row', justifyContent: 'space-between', gap: 16 },
  name: { flexShrink: 1 },
  total: { flexShrink: 0 },
});

export { TransactionList, type TransactionListProps };
