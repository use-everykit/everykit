import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Group, moneyParts, Text, useMoney, useRoom } from '../base';
import { ProgressBar } from '../charts';
import { Card } from '../content';
import { useLabels, useLocale } from '../theme';

interface SavingsGoalProps {
  /** What the money is for. */
  readonly name: string;
  readonly saved: number;
  readonly goal: number;
  /** A code such as EUR. */
  readonly currency: string;
  /** What usually goes in each month, to tell how long it still takes. */
  readonly perMonth?: number;
  /** Amounts to add with one press. */
  readonly quickAdd: readonly number[];
  /** Never gets more than what is left to save. */
  readonly onAdd: (amount: number) => void;
}

const BUTTON_WIDTH: number = 80;

const SavingsGoal: FC<SavingsGoalProps> = ({
  name,
  saved,
  goal,
  currency,
  perMonth = 0,
  quickAdd,
  onAdd,
}) => {
  const labels = useLabels();
  const money = useMoney(currency);
  const { places } = moneyParts(currency, useLocale());
  const { room, onLayout } = useRoom();
  const left = Number((goal - saved).toFixed(places));
  const isDone = left <= 0;

  const remaining = (): string => {
    if (isDone) return labels.goalReached;
    const amount = money(left, { short: true });
    return perMonth <= 0
      ? labels.toGo(amount)
      : labels.toGoFor(amount, Math.ceil(left / perMonth), money(perMonth, { short: true }));
  };

  return (
    <View onLayout={onLayout}>
      <Group>
        <Card style={styles.goal}>
          <Text>{name}</Text>
          <Text variant="title" role="status">
            {labels.outOf(money(saved, { short: true }), money(goal, { short: true }))}
          </Text>
          <View style={styles.bar}>
            <ProgressBar label={labels.savedSoFar} value={saved / goal} />
          </View>
          <Text variant="small" color="muted">
            {remaining()}
          </Text>
        </Card>
        <Group direction={room < quickAdd.length * BUTTON_WIDTH ? 'column' : 'row'} equal>
          {quickAdd.map((amount) => (
            <Button
              key={amount}
              variant="secondary"
              disabled={isDone}
              onPress={() => onAdd(Math.min(amount, left))}
              style={styles.button}
            >
              {money(amount, { signed: true, short: true })}
            </Button>
          ))}
        </Group>
      </Group>
    </View>
  );
};

const styles = StyleSheet.create({
  goal: { gap: 4, paddingHorizontal: 16, paddingVertical: 14 },
  bar: { paddingVertical: 5 },
  button: { paddingHorizontal: 8 },
});

export { SavingsGoal, type SavingsGoalProps };
