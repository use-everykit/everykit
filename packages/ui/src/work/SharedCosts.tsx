import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Group, Text, useMoney, useRoom } from '../base';
import { Avatar, Card, ListItem, type Person } from '../content';
import { useLabels } from '../theme';

interface Balance {
  readonly id: string;
  readonly person: Person;
  /** What it was for. */
  readonly detail: string;
  /** Below zero when you owe them. */
  readonly amount: number;
  /** For a debt of yours that is paid. */
  readonly settled?: boolean;
}

interface SharedCostsProps {
  readonly title: string;
  /** Such as "€486 spent by four people". */
  readonly detail: string;
  /** A code such as EUR. */
  readonly currency: string;
  readonly balances: readonly Balance[];
  /** Gets the id of a balance that you owe. */
  readonly onSettle: (id: string) => void;
}

const STACK_BELOW: number = 240;

const SharedCosts: FC<SharedCostsProps> = ({ title, detail, currency, balances, onSettle }) => {
  const labels = useLabels();
  const money = useMoney(currency);
  const { room, onLayout } = useRoom();
  const isNarrow = room < STACK_BELOW;

  return (
    <View onLayout={onLayout}>
      <Group>
        <Card style={styles.header}>
          <Text variant="heading">{title}</Text>
          <Text>{detail}</Text>
        </Card>
        {balances.map(({ id, person, detail: reason, amount, settled = false }) => {
          const sum = money(settled ? 0 : Math.abs(amount));
          return (
            <ListItem
              key={id}
              leading={<Avatar {...person} />}
              title={amount < 0 ? labels.youOwe(person.name) : labels.owesYou(person.name)}
              detail={isNarrow ? `${sum}\n${reason}` : reason}
              trailing={isNarrow ? null : <Text weight="semibold">{sum}</Text>}
            />
          );
        })}
        {balances
          .filter(({ amount }) => amount < 0)
          .map(({ id, person, amount, settled = false }) => {
            const sum = money(-amount);
            return settled ? (
              <Button key={`${id}-paid`} disabled icon="check">
                {labels.paidPerson(person.name, sum)}
              </Button>
            ) : (
              <Button key={`${id}-pay`} onPress={() => onSettle(id)}>
                {labels.payPerson(person.name, sum)}
              </Button>
            );
          })}
      </Group>
    </View>
  );
};

const styles = StyleSheet.create({
  header: { gap: 4, paddingHorizontal: 16, paddingVertical: 14 },
});

export { SharedCosts, type Balance, type SharedCostsProps };
